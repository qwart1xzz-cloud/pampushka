import atexit
import os
import tempfile
from pathlib import Path

import pytest
from fastapi.testclient import TestClient


_database_file = tempfile.NamedTemporaryFile(prefix="pampushka-test-", suffix=".sqlite", delete=False)
_database_file.close()
_database_path = Path(_database_file.name)
os.environ["DATABASE_URL"] = f"sqlite:///{_database_path}"
os.environ["SESSION_SECRET"] = "test-only-session-secret-with-sufficient-length"
os.environ["SEED_STAFF_EMAIL"] = "owner@example.test"
os.environ["SEED_STAFF_PASSWORD"] = "test-password-only"
os.environ["SEED_DEMO_DATA"] = "true"
atexit.register(lambda: _database_path.unlink(missing_ok=True))

from backend.main import app  # noqa: E402


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as test_client:
        yield test_client


def test_menu_is_seeded(client):
    response = client.get("/api/v1/menu")

    assert response.status_code == 200
    data = response.json()
    assert len(data["categories"]) == 6
    assert len(data["items"]) == 18
    assert {item["id"] for item in data["items"]} >= {"meat-samsa", "croissant"}


def test_public_order_validates_and_uses_database_prices(client):
    invalid = client.post(
        "/api/v1/orders",
        json={
            "customer_name": "Demo customer",
            "customer_phone": "+7 700 000 00 00",
            "order_type": "delivery",
            "delivery_address": "",
            "payment_method": "kaspi",
            "items": [{"product_id": "croissant", "quantity": 2}],
        },
    )
    assert invalid.status_code == 422

    response = client.post(
        "/api/v1/orders",
        json={
            "customer_name": "Demo customer",
            "customer_phone": "+7 700 000 00 00",
            "order_type": "delivery",
            "preferred_time": "18:30",
            "delivery_address": "Demo address",
            "payment_method": "kaspi",
            "items": [{"product_id": "croissant", "quantity": 2}],
        },
    )

    assert response.status_code == 201
    order = response.json()
    assert order["number"].startswith("P-")
    assert order["subtotal"] == 980
    assert order["status"] == "new"
    assert order["payment_status"] == "simulated"
    assert order["items"][0]["unit_price"] == 490

    onsite_without_branch = client.post(
        "/api/v1/orders",
        json={
            "customer_name": "Demo customer",
            "customer_phone": "+7 700 000 00 00",
            "order_type": "onsite",
            "preferred_time": "19:00",
            "payment_method": "jusan",
            "items": [{"product_id": "apple-pie", "quantity": 1}],
        },
    )
    assert onsite_without_branch.status_code == 422

    onsite = client.post(
        "/api/v1/orders",
        json={
            "customer_name": "Demo customer",
            "customer_phone": "+7 700 000 00 00",
            "order_type": "onsite",
            "preferred_time": "19:00",
            "branch_id": "astana-main",
            "payment_method": "jusan",
            "items": [{"product_id": "apple-pie", "quantity": 1}],
        },
    )
    assert onsite.status_code == 201
    assert onsite.json()["branch"]["id"] == "astana-main"
    assert onsite.json()["subtotal"] == 780


def test_staff_authentication_filters_and_status_history(client):
    assert client.get("/.env").status_code == 404
    assert client.get("/staff").status_code == 200

    unauthenticated = client.get("/api/v1/staff/orders")
    assert unauthenticated.status_code == 401

    login = client.post(
        "/api/v1/auth/login",
        json={"email": "owner@example.test", "password": "test-password-only"},
    )
    assert login.status_code == 200
    assert login.json()["employee"]["role"] == "owner"

    orders = client.get("/api/v1/staff/orders", params={"status": "new", "limit": 1})
    assert orders.status_code == 200
    assert len(orders.json()["items"]) == 1
    assert orders.json()["total"] >= 1

    order_id = orders.json()["items"][0]["id"]
    rejected_update = client.patch(
        f"/api/v1/staff/orders/{order_id}/status",
        json={"status": "confirmed"},
    )
    assert rejected_update.status_code == 403

    update = client.patch(
        f"/api/v1/staff/orders/{order_id}/status",
        headers={"X-Requested-With": "PampushkaStaff"},
        json={"status": "confirmed"},
    )
    assert update.status_code == 200
    assert update.json()["status"] == "confirmed"
    assert update.json()["status_history"][-1]["changed_by"] == "Владелец Pampushka"

    invalid_transition = client.patch(
        f"/api/v1/staff/orders/{order_id}/status",
        headers={"X-Requested-With": "PampushkaStaff"},
        json={"status": "confirmed"},
    )
    assert invalid_transition.status_code == 409

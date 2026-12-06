import atexit
import os
import tempfile
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, inspect, text


_database_file = tempfile.NamedTemporaryFile(prefix="pampushka-test-", suffix=".sqlite", delete=False)
_database_file.close()
_database_path = Path(_database_file.name)
os.environ["DATABASE_URL"] = f"sqlite:///{_database_path}"
os.environ["SESSION_SECRET"] = "test-only-session-secret-with-sufficient-length"
os.environ["SEED_STAFF_EMAIL"] = "owner@example.test"
os.environ["SEED_STAFF_PASSWORD"] = "test-password-only"
os.environ["SEED_DEMO_DATA"] = "true"
atexit.register(lambda: _database_path.unlink(missing_ok=True))

from backend.main import app, ensure_catalog_columns  # noqa: E402


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as test_client:
        yield test_client


def test_menu_is_seeded(client):
    response = client.get("/api/v1/menu")

    assert response.status_code == 200
    data = response.json()
    assert len(data["categories"]) == 8
    assert len(data["items"]) == 192
    assert {item["image"] for item in data["items"]} == {"images/menu-placeholder.svg"}
    assert {category["id"] for category in data["categories"]} == {
        "showcase", "baking", "samsa", "pies", "buns", "cookies", "semifinished", "preserves"
    }

    branches = client.get("/api/v1/branches")
    assert branches.status_code == 200
    assert [branch["address"] for branch in branches.json()] == [
        "Проспект Улы Дала, 67",
        "Проспект Улы Дала, 31",
        "Улица Розы Баглановой, 6/4",
        "1-й переулок Степана Разина, 18Б",
        "ЖК Manhattan-4, улица Айтеке би, 14",
        "Улица Ахмет Байтурсынулы, 47",
        "Проспект Абылай хана, 52",
        "Проспект Ракымжан Кошкарбаев, 27/1",
        "Улица Каныш Сатпаев, 24",
        "Улица Сауран, 3/1",
        "Улица Илияс Омаров, 19",
        "Улица Керей, Жанибек хандар, 15",
        "Улица Е-15, 13/1",
        "Улица Шокана Уалиханова, 13",
        "Улица Сагадат Нурмагамбетов, 29",
        "Улица Бухар жырау, 42",
        "Улица Шамши Калдаяков, 23а",
        "Улица Бердибек Сокпакбаев, 5",
        "Улица Ахмет Байтурсынулы, 32/4",
        "Проспект Богенбай батыра, 1",
    ]

    products = {item["name"]["ru"]: item for item in data["items"]}
    assert products["Пирожки с картошкой"]["price"] == 350
    assert products["Пирожки с картошкой"]["unit"] == "piece"
    assert products["Безе"]["price"] == 6200
    assert products["Безе"]["unit"] == "kg"
    assert products["Тарталетки"]["price"] == 1620
    assert products["Тарталетки"]["unit"] == "pack"
    assert products["Тарталетки"]["size"] == "12 шт."
    assert products["Абрикос, вишня, слива"]["size"] == "2 л"


def test_public_order_validates_and_uses_database_prices(client):
    invalid = client.post(
        "/api/v1/orders",
        json={
            "customer_name": "Demo customer",
            "customer_phone": "+7 700 000 00 00",
            "order_type": "delivery",
            "delivery_address": "",
            "payment_method": "kaspi",
            "items": [{"product_id": "baking-savory-to-go-pirozhki-s-kartoshkoi-piece", "quantity": 2}],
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
            "items": [{"product_id": "baking-savory-to-go-pirozhki-s-kartoshkoi-piece", "quantity": 2}],
        },
    )

    assert response.status_code == 201
    order = response.json()
    assert order["number"].startswith("P-")
    assert order["subtotal"] == 700
    assert order["status"] == "new"
    assert order["payment_status"] == "simulated"
    assert order["items"][0]["unit_price"] == 350
    assert order["items"][0]["unit"] == "piece"

    onsite_without_branch = client.post(
        "/api/v1/orders",
        json={
            "customer_name": "Demo customer",
            "customer_phone": "+7 700 000 00 00",
            "order_type": "onsite",
            "preferred_time": "19:00",
            "payment_method": "jusan",
            "items": [{"product_id": "samsa-piece-samsa-s-myasom-uigurskaya-piece", "quantity": 1}],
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
            "branch_id": "branch-01-uly-dala-67",
            "payment_method": "jusan",
            "items": [{"product_id": "samsa-piece-samsa-s-myasom-uigurskaya-piece", "quantity": 1}],
        },
    )
    assert onsite.status_code == 201
    assert onsite.json()["branch"]["id"] == "branch-01-uly-dala-67"
    assert onsite.json()["subtotal"] == 480

    by_weight = client.post(
        "/api/v1/orders",
        json={
            "customer_name": "Demo customer",
            "customer_phone": "+7 700 000 00 00",
            "order_type": "delivery",
            "preferred_time": "20:00",
            "delivery_address": "Demo address",
            "payment_method": "kaspi",
            "items": [{"product_id": "baking-by-weight-beze-kg", "quantity": 2}],
        },
    )
    assert by_weight.status_code == 201
    assert by_weight.json()["subtotal"] == 12400
    assert by_weight.json()["items"][0]["unit"] == "kg"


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


def test_existing_database_gets_catalog_columns(monkeypatch, tmp_path):
    legacy_engine = create_engine(f"sqlite:///{tmp_path / 'legacy.sqlite'}")
    with legacy_engine.begin() as connection:
        connection.execute(text("CREATE TABLE categories (id TEXT PRIMARY KEY, name JSON, position INTEGER)"))
        connection.execute(
            text(
                "CREATE TABLE products (id TEXT PRIMARY KEY, category_id TEXT, name JSON, "
                "price INTEGER, image TEXT, featured BOOLEAN, is_available BOOLEAN)"
            )
        )
        connection.execute(
            text(
                "CREATE TABLE order_items (id INTEGER PRIMARY KEY, order_id INTEGER, product_id TEXT, "
                "product_name TEXT, unit_price INTEGER, quantity INTEGER)"
            )
        )

    monkeypatch.setattr("backend.main.engine", legacy_engine)
    ensure_catalog_columns()
    inspector = inspect(legacy_engine)

    assert {column["name"] for column in inspector.get_columns("categories")} >= {"subcategories"}
    assert {column["name"] for column in inspector.get_columns("products")} >= {
        "subcategory", "description", "unit", "size"
    }
    assert {column["name"] for column in inspector.get_columns("order_items")} >= {"unit"}
    legacy_engine.dispose()

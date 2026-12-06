import json
import re
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Dict, List

from sqlalchemy import select
from sqlalchemy.orm import Session

from .models import (
    Branch,
    Category,
    Employee,
    Order,
    OrderItem,
    OrderStatusHistory,
    Product,
)
from .security import hash_password


ROOT = Path(__file__).resolve().parent.parent
CATALOG_PATH = ROOT / "js" / "menu-data.js"
CATALOG_PATTERN = re.compile(
    r"window\.PAMPUSHKA_MENU_DATA\s*=\s*JSON\.parse\(String\.raw`([\s\S]*?)`\);"
)

def load_catalog() -> Dict[str, Any]:
    source = CATALOG_PATH.read_text(encoding="utf-8")
    match = CATALOG_PATTERN.search(source)
    if not match:
        raise RuntimeError(f"Could not find the JSON catalog in {CATALOG_PATH}")
    catalog = json.loads(match.group(1))
    if not all(isinstance(catalog.get(key), list) for key in ("categories", "branches", "items")):
        raise RuntimeError(f"Invalid menu catalog structure in {CATALOG_PATH}")
    if not isinstance(catalog.get("placeholderImage"), str) or not catalog["placeholderImage"]:
        raise RuntimeError(f"Missing placeholder image in {CATALOG_PATH}")
    return catalog


def seed_database(
    db: Session,
    seed_demo_data: bool,
    staff_email: str,
    staff_password: str,
) -> None:
    catalog = load_catalog()
    categories = catalog["categories"]
    branches = catalog["branches"]
    items = catalog["items"]
    placeholder_image = catalog["placeholderImage"]

    for data in categories:
        category = db.get(Category, data["id"])
        if category is None:
            db.add(Category(**data))
        else:
            category.name = data["name"]
            category.position = data["position"]
            category.subcategories = data["subcategories"]

    for data in branches:
        branch = db.get(Branch, data["id"])
        if branch is None:
            db.add(Branch(**data))
        else:
            branch.name = data["name"]
            branch.address = data["address"]
    db.flush()
    branch_ids = {data["id"] for data in branches}
    for branch in db.scalars(select(Branch)).all():
        branch.is_active = branch.id in branch_ids

    item_ids = {data["id"] for data in items}
    for product in db.scalars(select(Product)).all():
        product.is_available = product.id in item_ids

    for data in items:
        names = {
            "ru": data["name_ru"],
            "kk": data["name_kz"] or data["name_ru"],
            "en": data["name_en"] or data["name_ru"],
        }
        product = db.get(Product, data["id"])
        if product is None:
            product = Product(id=data["id"], category_id=data["category"], name=names)
            db.add(product)
        product.category_id = data["category"]
        product.subcategory = data["subcategory"]
        product.name = names
        product.description = data["description"]
        product.price = data["price"]
        product.unit = data["unit"]
        product.size = data["size"] or None
        product.image = placeholder_image
        product.featured = data["featured"]
        product.is_available = True

    if staff_email and staff_password and db.scalar(select(Employee).where(Employee.email == staff_email)) is None:
        db.add(
            Employee(
                email=staff_email.strip().lower(),
                full_name="Владелец Pampushka",
                password_hash=hash_password(staff_password),
                role="owner",
                is_active=True,
            )
        )

    db.flush()
    if seed_demo_data and db.scalar(select(Order.id).limit(1)) is None:
        _seed_demo_orders(db, branches[0]["id"])


def _seed_demo_orders(db: Session, branch_id: str) -> None:
    branch = db.get(Branch, branch_id)
    products = {
        product.id: product
        for product in db.scalars(
            select(Product).where(Product.is_available.is_(True)).order_by(Product.id)
        ).all()
    }
    product_ids = list(products)
    if len(product_ids) < 4:
        return

    demo = [
        {
            "customer_name": "Демо-заказ — новый",
            "customer_phone": "+7 000 000 00 01",
            "order_type": "delivery",
            "preferred_time": "18:30",
            "delivery_address": "Демо-адрес, Астана",
            "branch_id": None,
            "comment": "Тестовые данные для проверки панели",
            "payment_method": "kaspi",
            "payment_status": "simulated",
            "status": "new",
            "created_at": datetime.now(timezone.utc) - timedelta(minutes=12),
            "items": [(product_ids[0], 2), (product_ids[1], 1)],
        },
        {
            "customer_name": "Демо-заказ — в работе",
            "customer_phone": "+7 000 000 00 02",
            "order_type": "onsite",
            "preferred_time": "19:00",
            "delivery_address": None,
            "branch_id": branch.id if branch else None,
            "comment": "Тестовые данные для проверки статусов",
            "payment_method": "jusan",
            "payment_status": "simulated",
            "status": "in_production",
            "created_at": datetime.now(timezone.utc) - timedelta(hours=1),
            "items": [(product_ids[2], 1), (product_ids[3], 3)],
        },
    ]

    for data in demo:
        item_data = data.pop("items")
        subtotal = sum(products[product_id].price * quantity for product_id, quantity in item_data)
        order = Order(source="online", subtotal=subtotal, **data)
        db.add(order)
        db.flush()
        order.number = f"P-{order.id:06d}"
        for product_id, quantity in item_data:
            product = products[product_id]
            db.add(
                OrderItem(
                    order_id=order.id,
                    product_id=product.id,
                    product_name=product.name["ru"],
                    unit_price=product.price,
                    unit=product.unit,
                    quantity=quantity,
                )
            )
        db.add(
            OrderStatusHistory(
                order_id=order.id,
                status=order.status,
                changed_by="Демо-система",
                created_at=order.created_at,
            )
        )

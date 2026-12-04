from datetime import datetime, timedelta, timezone
from typing import Dict, List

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


CATEGORIES = [
    {"id": "showcase", "name": {"ru": "Витрина", "kk": "Витрина", "en": "Our favorites"}, "position": 0},
    {"id": "baking", "name": {"ru": "Выпечка", "kk": "Пісірме", "en": "Bakery"}, "position": 1},
    {"id": "samsa", "name": {"ru": "Самса", "kk": "Самса", "en": "Samsa"}, "position": 2},
    {"id": "pies", "name": {"ru": "Пироги", "kk": "Бәліштер", "en": "Pies"}, "position": 3},
    {"id": "buns", "name": {"ru": "Булочки", "kk": "Тоқаштар", "en": "Buns"}, "position": 4},
    {"id": "cookies", "name": {"ru": "Печенье", "kk": "Печенье", "en": "Cookies"}, "position": 5},
]

PRODUCTS = [
    {
        "id": "meat-samsa", "category_id": "samsa", "featured": True, "price": 650,
        "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Самса с говядиной", "kk": "Сиыр еті қосылған самса", "en": "Beef samsa"},
    },
    {
        "id": "cinnamon-roll", "category_id": "buns", "featured": True, "price": 550,
        "image": "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Улитка с корицей", "kk": "Даршын қосылған тоқаш", "en": "Cinnamon swirl"},
    },
    {
        "id": "apple-pie", "category_id": "pies", "featured": True, "price": 780,
        "image": "https://images.unsplash.com/photo-1535920527002-b35e96722eb9?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Яблочный пирог", "kk": "Алма бәліші", "en": "Apple pie"},
    },
    {
        "id": "croissant", "category_id": "baking", "featured": True, "price": 490,
        "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Слоёный круассан", "kk": "Қатпарлы круассан", "en": "Flaky croissant"},
    },
    {
        "id": "chocolate-cookie", "category_id": "cookies", "featured": True, "price": 350,
        "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Печенье с шоколадом", "kk": "Шоколады бар печенье", "en": "Chocolate chip cookie"},
    },
    {
        "id": "cheese-bun", "category_id": "buns", "featured": True, "price": 420,
        "image": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Булочка с сыром", "kk": "Ірімшік қосылған тоқаш", "en": "Cheese bun"},
    },
    {
        "id": "chicken-samsa", "category_id": "samsa", "featured": False, "price": 590,
        "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Самса с курицей", "kk": "Тауық еті қосылған самса", "en": "Chicken samsa"},
    },
    {
        "id": "pumpkin-samsa", "category_id": "samsa", "featured": False, "price": 480,
        "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Самса с тыквой", "kk": "Асқабақ қосылған самса", "en": "Pumpkin samsa"},
    },
    {
        "id": "meat-pie", "category_id": "pies", "featured": False, "price": 850,
        "image": "https://images.unsplash.com/photo-1535920527002-b35e96722eb9?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Пирог с мясом", "kk": "Ет бәліші", "en": "Meat pie"},
    },
    {
        "id": "berry-pie", "category_id": "pies", "featured": False, "price": 820,
        "image": "https://images.unsplash.com/photo-1535920527002-b35e96722eb9?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Ягодный пирог", "kk": "Жидек бәліші", "en": "Berry pie"},
    },
    {
        "id": "vanilla-bun", "category_id": "buns", "featured": False, "price": 390,
        "image": "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Ванильная булочка", "kk": "Ванильді тоқаш", "en": "Vanilla bun"},
    },
    {
        "id": "poppy-bun", "category_id": "buns", "featured": False, "price": 450,
        "image": "https://images.unsplash.com/photo-1608198093002-ad4e005484c1?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Булочка с маком", "kk": "Көкнәрлі тоқаш", "en": "Poppy seed bun"},
    },
    {
        "id": "shortbread", "category_id": "cookies", "featured": False, "price": 320,
        "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Песочное печенье", "kk": "Үгілмелі печенье", "en": "Shortbread cookies"},
    },
    {
        "id": "oat-cookie", "category_id": "cookies", "featured": False, "price": 300,
        "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Овсяное печенье", "kk": "Сұлы печеньесі", "en": "Oat cookies"},
    },
    {
        "id": "curd-cookie", "category_id": "cookies", "featured": False, "price": 380,
        "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Творожное печенье", "kk": "Ірімшікті печенье", "en": "Cottage cheese cookies"},
    },
    {
        "id": "cheese-croissant", "category_id": "baking", "featured": False, "price": 570,
        "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Круассан с сыром", "kk": "Ірімшікті круассан", "en": "Cheese croissant"},
    },
    {
        "id": "cottage-puff", "category_id": "baking", "featured": False, "price": 520,
        "image": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Слойка с творогом", "kk": "Ірімшік қосылған қаттама", "en": "Cottage cheese puff"},
    },
    {
        "id": "cherry-puff", "category_id": "baking", "featured": False, "price": 490,
        "image": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=720&q=85",
        "name": {"ru": "Слойка с вишней", "kk": "Шие қосылған қаттама", "en": "Cherry puff pastry"},
    },
]

BRANCHES = [
    {
        "id": "astana-main",
        "name": {
            "ru": "Pampushka — Астана (адрес уточняется)",
            "kk": "Pampushka — Астана (мекенжайы нақтылануда)",
            "en": "Pampushka — Astana (address to be confirmed)",
        },
        "address": None,
    }
]


def seed_database(
    db: Session,
    seed_demo_data: bool,
    staff_email: str,
    staff_password: str,
) -> None:
    for data in CATEGORIES:
        if db.get(Category, data["id"]) is None:
            db.add(Category(**data))

    for data in BRANCHES:
        if db.get(Branch, data["id"]) is None:
            db.add(Branch(**data))

    db.flush()
    for data in PRODUCTS:
        if db.get(Product, data["id"]) is None:
            db.add(Product(**data, is_available=True))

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
        _seed_demo_orders(db)


def _seed_demo_orders(db: Session) -> None:
    branch = db.get(Branch, "astana-main")
    products = {product.id: product for product in db.scalars(select(Product)).all()}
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
            "items": [("meat-samsa", 2), ("cinnamon-roll", 1)],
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
            "items": [("apple-pie", 1), ("croissant", 3)],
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

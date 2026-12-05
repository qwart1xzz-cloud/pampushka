import os
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from typing import Optional
from urllib.parse import urlparse

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, Query, Request, Response
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy import func, inspect, or_, select, text
from sqlalchemy.orm import Session, joinedload, selectinload
from starlette.middleware.sessions import SessionMiddleware

from .database import Base, ROOT, SessionLocal, engine, get_db
from .models import (
    Branch,
    Category,
    Employee,
    Order,
    OrderItem,
    OrderStatusHistory,
    Product,
)
from .schemas import (
    BranchOutput,
    CategoryOutput,
    LoginRequest,
    OrderCreate,
    OrderStatusUpdate,
    ProductOutput,
)
from .security import verify_password
from .seed_data import seed_database


load_dotenv(ROOT / ".env")
SESSION_SECRET = os.getenv("SESSION_SECRET", "")
if len(SESSION_SECRET) < 32 or SESSION_SECRET == "replace-with-a-long-random-secret":
    raise RuntimeError("Set SESSION_SECRET to a random value of at least 32 characters in .env.")

COOKIE_SECURE = os.getenv("COOKIE_SECURE", "false").strip().lower() == "true"
SEED_STAFF_EMAIL = os.getenv("SEED_STAFF_EMAIL", "").strip().lower()
SEED_STAFF_PASSWORD = os.getenv("SEED_STAFF_PASSWORD", "")
SEED_DEMO_DATA = os.getenv("SEED_DEMO_DATA", "false").strip().lower() == "true"

ORDER_STATUSES = {
    "new",
    "confirmed",
    "in_production",
    "ready",
    "issued",
    "cancelled",
}
ALLOWED_STATUS_TRANSITIONS = {
    "new": {"confirmed", "cancelled"},
    "confirmed": {"in_production", "cancelled"},
    "in_production": {"ready", "cancelled"},
    "ready": {"issued", "cancelled"},
    "issued": set(),
    "cancelled": set(),
}
ORDER_STATUS_LABELS = {
    "new": "Новый",
    "confirmed": "Подтверждён",
    "in_production": "В производстве",
    "ready": "Готов",
    "issued": "Выдан",
    "cancelled": "Отменён",
}
ORDER_VIEW_ROLES = {"owner", "admin", "manager", "cashier", "seller"}


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    ensure_catalog_columns()
    with SessionLocal.begin() as db:
        seed_database(
            db,
            seed_demo_data=SEED_DEMO_DATA,
            staff_email=SEED_STAFF_EMAIL,
            staff_password=SEED_STAFF_PASSWORD,
        )
    yield


app = FastAPI(
    title="Pampushka API",
    version="1.0.0",
    description="Заказы и каталог Pampushka",
    lifespan=lifespan,
)
app.add_middleware(
    SessionMiddleware,
    secret_key=SESSION_SECRET,
    session_cookie="pampushka_staff_session",
    max_age=60 * 60 * 12,
    same_site="lax",
    https_only=COOKIE_SECURE,
)


def require_same_origin(request: Request) -> None:
    origin = request.headers.get("origin")
    if not origin:
        return
    expected = f"{request.url.scheme}://{request.headers.get('host', '')}"
    if origin.rstrip("/") != expected.rstrip("/"):
        raise HTTPException(status_code=403, detail="Cross-origin request rejected")


def ensure_catalog_columns() -> None:
    additions = {
        "categories": {"subcategories": "JSON"},
        "products": {
            "subcategory": "VARCHAR(64) NOT NULL DEFAULT 'all'",
            "description": "TEXT NOT NULL DEFAULT ''",
            "unit": "VARCHAR(16) NOT NULL DEFAULT 'piece'",
            "size": "VARCHAR(100)",
        },
        "order_items": {"unit": "VARCHAR(16) NOT NULL DEFAULT 'piece'"},
    }
    inspector = inspect(engine)
    with engine.begin() as connection:
        for table, columns in additions.items():
            present = {column["name"] for column in inspector.get_columns(table)}
            for name, definition in columns.items():
                if name not in present:
                    connection.execute(text(f"ALTER TABLE {table} ADD COLUMN {name} {definition}"))


def require_staff_request(request: Request) -> None:
    require_same_origin(request)
    if request.headers.get("x-requested-with") != "PampushkaStaff":
        raise HTTPException(status_code=403, detail="CSRF check failed")


def get_current_employee(request: Request, db: Session = Depends(get_db)) -> Employee:
    employee_id = request.session.get("employee_id")
    if not employee_id:
        raise HTTPException(status_code=401, detail="Authentication required")
    employee = db.get(Employee, employee_id)
    if employee is None or not employee.is_active:
        request.session.clear()
        raise HTTPException(status_code=401, detail="Authentication required")
    return employee


def require_roles(*allowed_roles: str):
    def role_dependency(employee: Employee = Depends(get_current_employee)) -> Employee:
        if employee.role not in allowed_roles:
            raise HTTPException(status_code=403, detail="Insufficient permissions")
        return employee

    return role_dependency


def serialize_employee(employee: Employee) -> dict:
    return {
        "id": employee.id,
        "email": employee.email,
        "full_name": employee.full_name,
        "role": employee.role,
    }


def serialize_order(order: Order) -> dict:
    branch = order.branch
    return {
        "id": order.id,
        "number": order.number or f"P-{order.id:06d}",
        "customer_name": order.customer_name,
        "customer_phone": order.customer_phone,
        "source": order.source,
        "order_type": order.order_type,
        "preferred_time": order.preferred_time,
        "delivery_address": order.delivery_address,
        "branch": (
            {
                "id": branch.id,
                "name": branch.name,
                "address": branch.address,
            }
            if branch
            else None
        ),
        "comment": order.comment,
        "subtotal": order.subtotal,
        "status": order.status,
        "status_label": ORDER_STATUS_LABELS.get(order.status, order.status),
        "payment_method": order.payment_method,
        "payment_status": order.payment_status,
        "created_at": order.created_at.isoformat(),
        "updated_at": order.updated_at.isoformat(),
        "items": [
            {
                "product_id": item.product_id,
                "name": item.product_name,
                "unit_price": item.unit_price,
                "unit": item.unit,
                "quantity": item.quantity,
                "total": item.unit_price * item.quantity,
            }
            for item in order.items
        ],
        "status_history": [
            {
                "status": entry.status,
                "label": ORDER_STATUS_LABELS.get(entry.status, entry.status),
                "changed_by": entry.changed_by,
                "created_at": entry.created_at.isoformat(),
            }
            for entry in order.status_history
        ],
    }


def order_query():
    return select(Order).options(
        joinedload(Order.branch),
        selectinload(Order.items),
        selectinload(Order.status_history),
    )


@app.get("/api/v1/health")
def health(db: Session = Depends(get_db)):
    db.execute(select(1))
    return {"status": "ok"}


@app.get("/api/v1/menu")
def get_menu(db: Session = Depends(get_db)):
    categories = db.scalars(select(Category).order_by(Category.position)).all()
    products = db.scalars(
        select(Product)
        .where(Product.is_available.is_(True))
        .order_by(Product.category_id, Product.id)
    ).all()
    return {
        "categories": [CategoryOutput.model_validate(category).model_dump() for category in categories],
        "items": [
            ProductOutput(
                id=product.id,
                category=product.category_id,
                subcategory=product.subcategory,
                featured=product.featured,
                price=product.price,
                unit=product.unit,
                size=product.size,
                description=product.description,
                image=product.image,
                name=product.name,
                name_ru=product.name["ru"],
                name_kz=product.name["kk"],
                name_en=product.name["en"],
            ).model_dump()
            for product in products
        ],
    }


@app.get("/api/v1/branches", response_model=list[BranchOutput])
def get_branches(db: Session = Depends(get_db)):
    branches = db.scalars(select(Branch).where(Branch.is_active.is_(True)).order_by(Branch.id)).all()
    return [
        BranchOutput(id=branch.id, name=branch.name, address=branch.address)
        for branch in branches
    ]


@app.post("/api/v1/orders", status_code=201)
def create_order(order_input: OrderCreate, request: Request, db: Session = Depends(get_db)):
    require_same_origin(request)
    product_ids = [item.product_id for item in order_input.items]

    with db.begin():
        products = db.scalars(
            select(Product).where(
                Product.id.in_(product_ids),
                Product.is_available.is_(True),
            )
        ).all()
        product_by_id = {product.id: product for product in products}
        if len(product_by_id) != len(product_ids):
            raise HTTPException(status_code=422, detail="One or more products are unavailable")

        branch = None
        if order_input.order_type == "onsite":
            branch = db.get(Branch, order_input.branch_id)
            if branch is None or not branch.is_active:
                raise HTTPException(status_code=422, detail="Selected branch is unavailable")

        subtotal = sum(
            product_by_id[line.product_id].price * line.quantity
            for line in order_input.items
        )
        order = Order(
            customer_name=order_input.customer_name.strip(),
            customer_phone=order_input.customer_phone.strip(),
            source="online",
            order_type=order_input.order_type,
            preferred_time=order_input.preferred_time.strftime("%H:%M") if order_input.preferred_time else None,
            delivery_address=order_input.delivery_address.strip() if order_input.delivery_address else None,
            branch_id=branch.id if branch else None,
            comment=order_input.comment.strip() if order_input.comment else None,
            subtotal=subtotal,
            status="new",
            payment_method=order_input.payment_method,
            payment_status="simulated",
        )
        db.add(order)
        db.flush()
        order.number = f"P-{order.id:06d}"

        for line in order_input.items:
            product = product_by_id[line.product_id]
            db.add(
                OrderItem(
                    order_id=order.id,
                    product_id=product.id,
                    product_name=product.name["ru"],
                    unit_price=product.price,
                    unit=product.unit,
                    quantity=line.quantity,
                )
            )
        db.add(
            OrderStatusHistory(
                order_id=order.id,
                status="new",
                changed_by="Клиентский сайт",
            )
        )
        db.flush()

    return serialize_order(order)


@app.post("/api/v1/auth/login")
def login(
    credentials: LoginRequest,
    request: Request,
    db: Session = Depends(get_db),
):
    require_same_origin(request)
    email = credentials.email.strip().lower()
    employee = db.scalar(select(Employee).where(Employee.email == email))
    if employee is None or not employee.is_active or not verify_password(
        credentials.password, employee.password_hash
    ):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    request.session.clear()
    request.session["employee_id"] = employee.id
    return {"employee": serialize_employee(employee)}


@app.get("/api/v1/auth/me")
def current_employee(employee: Employee = Depends(get_current_employee)):
    return {"employee": serialize_employee(employee)}


@app.post("/api/v1/auth/logout", status_code=204)
def logout(
    request: Request,
    employee: Employee = Depends(get_current_employee),
):
    require_staff_request(request)
    request.session.clear()
    return Response(status_code=204)


@app.get("/api/v1/dashboard/summary")
def dashboard_summary(
    employee: Employee = Depends(get_current_employee),
    db: Session = Depends(get_db),
):
    today = datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)
    new_count = db.scalar(select(func.count(Order.id)).where(Order.status == "new")) or 0
    processing_count = db.scalar(
        select(func.count(Order.id)).where(Order.status.in_(("confirmed", "in_production")))
    ) or 0
    ready_count = db.scalar(select(func.count(Order.id)).where(Order.status == "ready")) or 0
    sales_today = db.scalar(
        select(func.coalesce(func.sum(Order.subtotal), 0)).where(Order.created_at >= today)
    ) or 0
    recent = (
        db.scalars(order_query().order_by(Order.created_at.desc()).limit(5)).all()
        if employee.role in ORDER_VIEW_ROLES
        else []
    )
    return {
        "employee": serialize_employee(employee),
        "new_orders": new_count,
        "processing_orders": processing_count,
        "ready_orders": ready_count,
        "sales_today": sales_today,
        "low_stock_items": 0,
        "production_tasks": 0,
        "recent_orders": [serialize_order(order) for order in recent],
    }


@app.get("/api/v1/staff/orders")
def list_staff_orders(
    status: Optional[str] = Query(default=None, max_length=24),
    source: Optional[str] = Query(default=None, pattern="^(all|online|offline)$"),
    search: Optional[str] = Query(default=None, max_length=160),
    offset: int = Query(default=0, ge=0),
    limit: int = Query(default=20, ge=1, le=100),
    employee: Employee = Depends(require_roles(*ORDER_VIEW_ROLES)),
    db: Session = Depends(get_db),
):
    filters = []
    if status and status != "all":
        if status not in ORDER_STATUSES:
            raise HTTPException(status_code=422, detail="Unknown order status")
        filters.append(Order.status == status)
    if source and source != "all":
        filters.append(Order.source == source)
    if search:
        pattern = f"%{search.strip()}%"
        filters.append(
            or_(
                Order.number.ilike(pattern),
                Order.customer_name.ilike(pattern),
                Order.customer_phone.ilike(pattern),
            )
        )

    total = db.scalar(select(func.count(Order.id)).where(*filters)) or 0
    orders = db.scalars(
        order_query().where(*filters).order_by(Order.created_at.desc()).offset(offset).limit(limit)
    ).all()
    return {
        "items": [serialize_order(order) for order in orders],
        "total": total,
        "offset": offset,
        "limit": limit,
    }


@app.get("/api/v1/staff/orders/{order_id}")
def get_staff_order(
    order_id: int,
    employee: Employee = Depends(require_roles(*ORDER_VIEW_ROLES)),
    db: Session = Depends(get_db),
):
    order = db.scalar(order_query().where(Order.id == order_id))
    if order is None:
        raise HTTPException(status_code=404, detail="Order not found")
    return serialize_order(order)


@app.patch("/api/v1/staff/orders/{order_id}/status")
def update_order_status(
    order_id: int,
    status_update: OrderStatusUpdate,
    request: Request,
    employee: Employee = Depends(require_roles(*ORDER_VIEW_ROLES)),
    db: Session = Depends(get_db),
):
    require_staff_request(request)
    order = db.scalar(select(Order).where(Order.id == order_id).with_for_update())
    if order is None:
        raise HTTPException(status_code=404, detail="Order not found")
    if status_update.status not in ALLOWED_STATUS_TRANSITIONS.get(order.status, set()):
        raise HTTPException(status_code=409, detail="This order status transition is not allowed")
    order.status = status_update.status
    order.updated_at = datetime.now(timezone.utc)
    db.add(
        OrderStatusHistory(
            order_id=order.id,
            status=status_update.status,
            changed_by=employee.full_name,
        )
    )
    db.commit()
    order = db.scalar(order_query().where(Order.id == order_id))
    return serialize_order(order)


@app.get("/")
@app.get("/index.html")
def customer_site():
    return FileResponse(ROOT / "index.html", media_type="text/html")


@app.get("/staff")
@app.get("/staff.html")
def staff_site():
    return FileResponse(ROOT / "staff.html", media_type="text/html")


app.mount("/css", StaticFiles(directory=ROOT / "css"), name="css")
app.mount("/js", StaticFiles(directory=ROOT / "js"), name="js")
app.mount("/images", StaticFiles(directory=ROOT / "images"), name="images")

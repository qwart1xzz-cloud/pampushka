from datetime import time
from typing import Dict, List, Literal, Optional

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


class SubcategoryOutput(BaseModel):
    id: str
    name: Dict[str, str]


class CategoryOutput(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    name: Dict[str, str]
    position: int
    subcategories: List[SubcategoryOutput]


class ProductOutput(BaseModel):
    id: str
    category: str
    subcategory: str
    featured: bool
    price: int
    unit: str
    size: Optional[str]
    description: str
    image: str
    name: Dict[str, str]
    name_ru: str
    name_kz: str
    name_en: str


class BranchOutput(BaseModel):
    id: str
    name: Dict[str, str]
    address: Optional[str]


class OrderItemCreate(BaseModel):
    product_id: str = Field(min_length=1, max_length=64)
    quantity: int = Field(ge=1, le=100)


class OrderCreate(BaseModel):
    customer_name: str = Field(min_length=1, max_length=160)
    customer_phone: str = Field(min_length=8, max_length=40)
    order_type: Literal["delivery", "onsite"]
    preferred_time: Optional[time] = None
    delivery_address: Optional[str] = Field(default=None, max_length=500)
    branch_id: Optional[str] = Field(default=None, max_length=64)
    comment: Optional[str] = Field(default=None, max_length=1000)
    payment_method: Literal["kaspi", "jusan"]
    items: List[OrderItemCreate] = Field(min_length=1, max_length=50)

    @field_validator("customer_name", "customer_phone", mode="before")
    @classmethod
    def trim_customer_fields(cls, value):
        return value.strip() if isinstance(value, str) else value

    @model_validator(mode="after")
    def validate_fulfillment(self):
        if self.order_type == "delivery" and not (self.delivery_address or "").strip():
            raise ValueError("delivery_address is required for delivery orders")
        if self.order_type == "onsite" and not self.branch_id:
            raise ValueError("branch_id is required for on-site orders")
        product_ids = [item.product_id for item in self.items]
        if len(product_ids) != len(set(product_ids)):
            raise ValueError("Each product may only appear once in items")
        return self


class OrderStatusUpdate(BaseModel):
    status: Literal["confirmed", "in_production", "ready", "issued", "cancelled"]


class LoginRequest(BaseModel):
    email: str = Field(min_length=3, max_length=255)
    password: str = Field(min_length=1, max_length=256)


class EmployeeOutput(BaseModel):
    id: int
    email: str
    full_name: str
    role: str

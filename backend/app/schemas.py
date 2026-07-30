"""Pydantic schemas for request and response validation."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr
from .models import Priority, Status


# ---- User ----
class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: EmailStr
    created_at: datetime


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


# ---- Task ----
class TaskCreate(BaseModel):
    title: str
    description: str | None = None
    priority: Priority = Priority.medium
    due_date: datetime | None = None
    category: str | None = None
    status: Status = Status.todo


class TaskUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    priority: Priority | None = None
    completed: bool | None = None
    due_date: datetime | None = None
    category: str | None = None
    status: Status | None = None

class TaskOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    description: str | None
    priority: Priority
    completed: bool
    due_date: datetime | None
    created_at: datetime
    category: str | None
    status: Status
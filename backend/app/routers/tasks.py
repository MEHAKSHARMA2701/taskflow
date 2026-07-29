"""CRUD endpoints for tasks, scoped to the authenticated user, with search/filter/sort/stats."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import get_db
from ..dependencies import get_current_user

router = APIRouter(prefix="/tasks", tags=["tasks"])


def _get_owned_task(task_id: int, db: Session, user: models.User) -> models.Task:
    task = (
        db.query(models.Task)
        .filter(models.Task.id == task_id, models.Task.owner_id == user.id)
        .first()
    )
    if task is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")
    return task


@router.get("/", response_model=list[schemas.TaskOut])
def list_tasks(
    completed: bool | None = None,
    category: str | None = None,
    search: str | None = None,
    sort_by: str = "created_at",
    order: str = "desc",
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    query = db.query(models.Task).filter(models.Task.owner_id == current_user.id)

    if completed is not None:
        query = query.filter(models.Task.completed == completed)
    if category:
        query = query.filter(models.Task.category == category)
    if search:
        query = query.filter(models.Task.title.ilike(f"%{search}%"))

    sort_column = {
        "created_at": models.Task.created_at,
        "due_date": models.Task.due_date,
        "priority": models.Task.priority,
        "title": models.Task.title,
    }.get(sort_by, models.Task.created_at)

    query = query.order_by(sort_column.asc() if order == "asc" else sort_column.desc())

    return query.all()


@router.get("/stats")
def get_stats(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    base = db.query(models.Task).filter(models.Task.owner_id == current_user.id)

    total = base.count()
    completed = base.filter(models.Task.completed == True).count()  # noqa: E712
    pending = total - completed

    priority_counts = (
        db.query(models.Task.priority, func.count(models.Task.id))
        .filter(models.Task.owner_id == current_user.id)
        .group_by(models.Task.priority)
        .all()
    )
    by_priority = {priority.value: count for priority, count in priority_counts}
    for level in ("low", "medium", "high"):
        by_priority.setdefault(level, 0)

    completion_rate = round((completed / total) * 100, 1) if total else 0.0

    return {
        "total": total,
        "completed": completed,
        "pending": pending,
        "completion_rate": completion_rate,
        "by_priority": by_priority,
    }


@router.post("/", response_model=schemas.TaskOut, status_code=status.HTTP_201_CREATED)
def create_task(
    task_in: schemas.TaskCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    task = models.Task(**task_in.model_dump(), owner_id=current_user.id)
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


@router.get("/{task_id}", response_model=schemas.TaskOut)
def get_task(
    task_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    return _get_owned_task(task_id, db, current_user)


@router.patch("/{task_id}", response_model=schemas.TaskOut)
def update_task(
    task_id: int,
    task_in: schemas.TaskUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    task = _get_owned_task(task_id, db, current_user)
    for field, value in task_in.model_dump(exclude_unset=True).items():
        setattr(task, field, value)
    db.commit()
    db.refresh(task)
    return task


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(
    task_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    task = _get_owned_task(task_id, db, current_user)
    db.delete(task)
    db.commit()
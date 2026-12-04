
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.database.database import get_db
from app.models.error import Error


router = APIRouter(
    prefix="/errors",
    tags=["Machine Errors"]
)


class ErrorCreate(BaseModel):
    error_id: str
    error_name: str
    category: str
    component: str
    status: str = "documented_name_only"


def format_error(error):
    return {
        "error_id": error.error_code,
        "error_name": error.title,
        "category": error.category,
        "component": error.component,
        "status": error.status
    }


# GET ALL ERRORS
@router.get("/")
def get_all_errors(db: Session = Depends(get_db)):
    errors = db.query(Error).order_by(Error.id.asc()).all()
    return [format_error(error) for error in errors]


# GET ERROR BY ID
@router.get("/{error_id}")
def get_error_by_id(
    error_id: str,
    db: Session = Depends(get_db)
):
    error = db.query(Error).filter(
        Error.error_code == error_id
    ).first()

    if not error:
        raise HTTPException(
            status_code=404,
            detail="Machine error not found"
        )

    return format_error(error)


# POST - CREATE ERROR
@router.post("/")
def create_error(
    data: ErrorCreate,
    db: Session = Depends(get_db)
):
    existing = db.query(Error).filter(
        Error.error_code == data.error_id
    ).first()

    if existing:
        raise HTTPException(
            status_code=409,
            detail="Error already exists"
        )

    new_error = Error(
        error_code=data.error_id,
        title=data.error_name,
        category=data.category,
        component=data.component,
        status=data.status
    )

    db.add(new_error)
    db.commit()
    db.refresh(new_error)

    return {
        "message": "Error created successfully",
        "error_id": new_error.error_code
    }


# PUT - UPDATE ERROR
@router.put("/{error_id}")
def update_error(
    error_id: str,
    data: ErrorCreate,
    db: Session = Depends(get_db)
):
    error = db.query(Error).filter(
        Error.error_code == error_id
    ).first()

    if not error:
        raise HTTPException(
            status_code=404,
            detail="Machine error not found"
        )

    if data.error_id != error_id:
        raise HTTPException(
            status_code=400,
            detail="Error ID cannot be changed"
        )

    error.title = data.error_name
    error.category = data.category
    error.component = data.component
    error.status = data.status

    db.commit()

    return {"message": "Error updated successfully"}


# DELETE - DELETE ERROR
@router.delete("/{error_id}")
def delete_error(
    error_id: str,
    db: Session = Depends(get_db)
):
    error = db.query(Error).filter(
        Error.error_code == error_id
    ).first()

    if not error:
        raise HTTPException(
            status_code=404,
            detail="Machine error not found"
        )

    db.delete(error)

    try:
        db.commit()
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Cannot delete this error because it may be linked to an incident"
        )

    return {"message": "Error deleted successfully"}

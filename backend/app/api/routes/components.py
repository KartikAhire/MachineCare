from pydantic import BaseModel
from typing import Optional


from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.component import Component


router = APIRouter(
    prefix="/components",
    tags=["Machine Components"]
)


# GET ALL COMPONENTS
@router.get("/")
def get_all_components(db: Session = Depends(get_db)):

    components = (
        db.query(Component)
        .order_by(Component.id.asc())
        .all()
    )

    return [
        {
            "component_id": component.component_id,
            "component_name": component.component_name,
            "category": component.category,
            "status": component.status
        }
        for component in components
    ]


# GET COMPONENT BY ID
@router.get("/{component_id}")
def get_component_by_id(
    component_id: str,
    db: Session = Depends(get_db)
):

    component = (
        db.query(Component)
        .filter(Component.component_id == component_id)
        .first()
    )

    if not component:
        raise HTTPException(
            status_code=404,
            detail="Machine component not found"
        )

    return {
        "component_id": component.component_id,
        "component_name": component.component_name,
        "category": component.category,
        "status": component.status
    }



# REQUEST MODEL
class ComponentCreate(BaseModel):
    component_id: str
    component_name: str
    category: str
    status: str = "needs_confirmation"
    description: Optional[str] = None
    camera_number: Optional[int] = None


# POST - ADD COMPONENT
@router.post("/")
def create_component(
    data: ComponentCreate,
    db: Session = Depends(get_db)
):
    existing = db.query(Component).filter(
        Component.component_id == data.component_id
    ).first()

    if existing:
        raise HTTPException(
            status_code=409,
            detail="Component already exists"
        )

    component = Component(**data.model_dump())

    db.add(component)
    db.commit()
    db.refresh(component)

    return {
        "message": "Component created successfully",
        "component_id": component.component_id
    }


# PUT - UPDATE COMPONENT
@router.put("/{component_id}")
def update_component(
    component_id: str,
    data: ComponentCreate,
    db: Session = Depends(get_db)
):
    component = db.query(Component).filter(
        Component.component_id == component_id
    ).first()

    if not component:
        raise HTTPException(
            status_code=404,
            detail="Component not found"
        )

    if data.component_id != component_id:
        raise HTTPException(
            status_code=400,
            detail="Component ID cannot be changed"
        )

    for key, value in data.model_dump().items():
        setattr(component, key, value)

    db.commit()

    return {"message": "Component updated successfully"}


# DELETE - DELETE COMPONENT
@router.delete("/{component_id}")
def delete_component(
    component_id: str,
    db: Session = Depends(get_db)
):
    component = db.query(Component).filter(
        Component.component_id == component_id
    ).first()

    if not component:
        raise HTTPException(
            status_code=404,
            detail="Component not found"
        )

    db.delete(component)
    db.commit()

    return {"message": "Component deleted successfully"}


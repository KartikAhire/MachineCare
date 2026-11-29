import json
from pathlib import Path

from fastapi import APIRouter, HTTPException

router = APIRouter(
    prefix="/components",
    tags=["Machine Components"]
)

PROJECT_ROOT = Path(__file__).resolve().parents[4]

COMPONENT_FILE = (
    PROJECT_ROOT
    / "data"
    / "components"
    / "component_catalog.json"
)


def load_components():
    try:
        with COMPONENT_FILE.open("r", encoding="utf-8") as file:
            data = json.load(file)
            return data.get("components", [])

    except FileNotFoundError:
        raise HTTPException(
            status_code=500,
            detail="Component catalog file not found"
        )

    except json.JSONDecodeError:
        raise HTTPException(
            status_code=500,
            detail="Component catalog contains invalid JSON"
        )


@router.get("/")
def get_all_components():
    return load_components()


@router.get("/{component_id}")
def get_component_by_id(component_id: str):

    components = load_components()

    for component in components:
        if component["component_id"] == component_id:
            return component

    raise HTTPException(
        status_code=404,
        detail="Machine component not found"
    )
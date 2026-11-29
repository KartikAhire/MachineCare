import json
from pathlib import Path

from fastapi import APIRouter, HTTPException

router = APIRouter(
    prefix="/workflows",
    tags=["Machine Workflows"]
)

PROJECT_ROOT = Path(__file__).resolve().parents[4]

WORKFLOW_FOLDER = PROJECT_ROOT / "data" / "workflows"


def load_workflow(workflow_name: str):
    file_path = WORKFLOW_FOLDER / f"{workflow_name}.json"

    try:
        with file_path.open("r", encoding="utf-8") as file:
            return json.load(file)

    except FileNotFoundError:
        raise HTTPException(
            status_code=404,
            detail="Workflow not found"
        )

    except json.JSONDecodeError:
        raise HTTPException(
            status_code=500,
            detail="Workflow file contains invalid JSON"
        )


@router.get("/startup")
def get_startup_workflow():
    return load_workflow("startup")


@router.get("/shutdown")
def get_shutdown_workflow():
    return load_workflow("shutdown")
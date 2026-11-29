import json
from pathlib import Path

from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/errors", tags=["Machine Errors"])

PROJECT_ROOT = Path(__file__).resolve().parents[4]
ERROR_FILE = PROJECT_ROOT / "data" / "errors" / "error_catalog.json"


def load_errors():
    try:
        with ERROR_FILE.open("r", encoding="utf-8") as file:
            data = json.load(file)
            return data.get("errors", [])
    except FileNotFoundError:
        raise HTTPException(
            status_code=500,
            detail="Error catalog file not found"
        )
    except json.JSONDecodeError:
        raise HTTPException(
            status_code=500,
            detail="Error catalog contains invalid JSON"
        )


@router.get("/")
def get_all_errors():
    return load_errors()


@router.get("/{error_id}")
def get_error_by_id(error_id: str):
    errors = load_errors()

    for error in errors:
        if error["error_id"] == error_id:
            return error

    raise HTTPException(
        status_code=404,
        detail="Machine error not found"
    )
import json
from pathlib import Path

from fastapi import APIRouter, HTTPException

router = APIRouter(
    prefix="/troubleshooting",
    tags=["Troubleshooting Guides"]
)

PROJECT_ROOT = Path(__file__).resolve().parents[4]

TROUBLESHOOTING_FILE = (
    PROJECT_ROOT
    / "data"
    / "troubleshooting"
    / "troubleshooting_catalog.json"
)


def load_guides():
    try:
        with TROUBLESHOOTING_FILE.open("r", encoding="utf-8") as file:
            data = json.load(file)
            return data.get("troubleshooting_guides", [])

    except FileNotFoundError:
        raise HTTPException(
            status_code=500,
            detail="Troubleshooting catalog file not found"
        )

    except json.JSONDecodeError:
        raise HTTPException(
            status_code=500,
            detail="Troubleshooting catalog contains invalid JSON"
        )


@router.get("/")
def get_all_guides():
    return load_guides()


@router.get("/{guide_id}")
def get_guide_by_id(guide_id: str):
    guides = load_guides()

    for guide in guides:
        if guide["guide_id"] == guide_id:
            return guide

    raise HTTPException(
        status_code=404,
        detail="Troubleshooting guide not found"
    )


@router.get("/error/{error_id}")
def get_guide_by_error(error_id: str):
    guides = load_guides()

    for guide in guides:
        if guide["error_id"] == error_id:
            return guide

    raise HTTPException(
        status_code=404,
        detail="No troubleshooting guide found for this error"
    )
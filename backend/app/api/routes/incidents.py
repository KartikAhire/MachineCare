
import json
from pathlib import Path
from datetime import datetime
from uuid import uuid4
from typing import Literal, Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(
    prefix="/incidents",
    tags=["Machine Incidents"]
)

PROJECT_ROOT = Path(__file__).resolve().parents[4]

INCIDENT_FILE = (
    PROJECT_ROOT
    / "data"
    / "incidents"
    / "incidents.json"
)


class IncidentCreate(BaseModel):
    error_id: str
    component_id: str
    reported_by: str
    description: str


class IncidentUpdate(BaseModel):
    status: Optional[
        Literal["Open", "In Progress", "Resolved"]
    ] = None

    resolution_notes: Optional[str] = None


def load_incidents():
    INCIDENT_FILE.parent.mkdir(parents=True, exist_ok=True)

    if not INCIDENT_FILE.exists():
        INCIDENT_FILE.write_text("[]", encoding="utf-8")

    with INCIDENT_FILE.open("r", encoding="utf-8") as file:
        try:
            return json.load(file)
        except json.JSONDecodeError:
            raise HTTPException(
                status_code=500,
                detail="Incident file contains invalid JSON"
            )


def save_incidents(incidents):
    with INCIDENT_FILE.open("w", encoding="utf-8") as file:
        json.dump(incidents, file, indent=4)


@router.post("/")
def create_incident(incident: IncidentCreate):
    incidents = load_incidents()

    new_incident = {
        "incident_id": f"INC-{uuid4().hex[:8].upper()}",
        "error_id": incident.error_id,
        "component_id": incident.component_id,
        "reported_by": incident.reported_by,
        "description": incident.description,
        "status": "Open",
        "created_at": datetime.now().astimezone().isoformat(),
        "resolution_notes": ""
    }

    incidents.append(new_incident)
    save_incidents(incidents)

    return new_incident


@router.get("/")
def get_all_incidents():
    return load_incidents()


@router.get("/{incident_id}")
def get_incident_by_id(incident_id: str):
    incidents = load_incidents()

    for incident in incidents:
        if incident["incident_id"] == incident_id:
            return incident

    raise HTTPException(
        status_code=404,
        detail="Incident not found"
    )


@router.patch("/{incident_id}")
def update_incident(
    incident_id: str,
    update_data: IncidentUpdate
):
    incidents = load_incidents()

    updates = update_data.model_dump(exclude_unset=True)

    if not updates:
        raise HTTPException(
            status_code=400,
            detail="Provide at least one field to update"
        )

    for incident in incidents:
        if incident["incident_id"] == incident_id:

            incident.update(updates)

            incident["updated_at"] = (
                datetime.now().astimezone().isoformat()
            )

            save_incidents(incidents)

            return incident

    raise HTTPException(
        status_code=404,
        detail="Incident not found"
    )




@router.get("/status/{status}")
def get_incidents_by_status(status: str):
    allowed_statuses = ["Open", "In Progress", "Resolved"]

    if status not in allowed_statuses:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid status. Choose from: {allowed_statuses}"
        )

    incidents = load_incidents()

    filtered_incidents = [
        incident
        for incident in incidents
        if incident["status"] == status
    ]

    return {
        "status": status,
        "total_incidents": len(filtered_incidents),
        "incidents": filtered_incidents
    }




@router.get("/dashboard/summary")
def get_incident_dashboard_summary():
    incidents = load_incidents()

    total_incidents = len(incidents)

    open_count = sum(
        1 for incident in incidents
        if incident["status"] == "Open"
    )

    in_progress_count = sum(
        1 for incident in incidents
        if incident["status"] == "In Progress"
    )

    resolved_count = sum(
        1 for incident in incidents
        if incident["status"] == "Resolved"
    )

    return {
        "total_incidents": total_incidents,
        "open_incidents": open_count,
        "in_progress_incidents": in_progress_count,
        "resolved_incidents": resolved_count
    }

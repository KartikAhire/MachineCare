
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime, timezone

from app.database.connection import Base


class Incident(Base):
    __tablename__ = "incidents"

    id = Column(Integer, primary_key=True, index=True)

    incident_code = Column(
        String(100),
        unique=True,
        nullable=False,
        index=True
    )

    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)

    severity = Column(String(50), default="medium")
    status = Column(String(50), default="open", nullable=False)

    component_id = Column(
        Integer,
        ForeignKey("components.id"),
        nullable=True
    )

    error_id = Column(
        Integer,
        ForeignKey("errors.id"),
        nullable=True
    )

    reported_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )

    resolved_at = Column(DateTime(timezone=True), nullable=True)

    component = relationship("Component")
    error = relationship("Error")

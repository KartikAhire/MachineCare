
from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime, timezone

from app.database.connection import Base


class Component(Base):
    __tablename__ = "components"

    id = Column(Integer, primary_key=True, index=True)

    component_id = Column(
        String(100),
        unique=True,
        nullable=False,
        index=True
    )

    component_name = Column(
        String(200),
        nullable=False
    )

    category = Column(
        String(150),
        nullable=False
    )

    description = Column(
        Text,
        nullable=True
    )

    camera_number = Column(
        Integer,
        nullable=True
    )

    status = Column(
        String(50),
        default="needs_confirmation",
        nullable=False
    )

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )

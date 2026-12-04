
from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime, timezone

from app.database.connection import Base


class Error(Base):
    __tablename__ = "errors"

    id = Column(Integer, primary_key=True, index=True)

    error_code = Column(
        String(100),
        unique=True,
        nullable=False,
        index=True
    )

    title = Column(String(200), nullable=False)

    category = Column(String(150), nullable=True)

    component = Column(String(200), nullable=True)

    status = Column(
        String(100),
        default="documented_name_only",
        nullable=False
    )

    description = Column(Text, nullable=True)

    severity = Column(String(50), default="medium")

    possible_cause = Column(Text, nullable=True)

    recommended_action = Column(Text, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )


from app.database.connection import Base, engine

# Import all models so SQLAlchemy registers their tables
from app.models.component import Component
from app.models.error import Error
from app.models.incident import Incident


def create_tables():
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully!")

    print("Registered tables:")
    for table_name in Base.metadata.tables:
        print("-", table_name)


if __name__ == "__main__":
    create_tables()


import json
from pathlib import Path

from app.database.connection import SessionLocal
from app.models.error import Error


PROJECT_ROOT = Path(__file__).resolve().parent.parent

ERROR_FILE = (
    PROJECT_ROOT
    / "data"
    / "errors"
    / "error_catalog.json"
)


def seed_errors():
    db = SessionLocal()

    try:
        with ERROR_FILE.open("r", encoding="utf-8") as file:
            data = json.load(file)

        errors = data.get("errors", [])

        inserted = 0
        updated = 0

        for item in errors:
            error = (
                db.query(Error)
                .filter(Error.error_code == item["error_id"])
                .first()
            )

            if error:
                error.title = item["error_name"]
                error.category = item["category"]
                error.component = item["component"]
                error.status = item["status"]
                updated += 1

            else:
                new_error = Error(
                    error_code=item["error_id"],
                    title=item["error_name"],
                    category=item["category"],
                    component=item["component"],
                    status=item["status"]
                )

                db.add(new_error)
                inserted += 1

        db.commit()

        print("Error import successful!")
        print("Total JSON errors:", len(errors))
        print("Inserted:", inserted)
        print("Updated:", updated)

    except Exception as error:
        db.rollback()
        print("Error import failed:", error)

    finally:
        db.close()


if __name__ == "__main__":
    seed_errors()

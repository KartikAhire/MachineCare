
import json
from pathlib import Path

from app.database.connection import SessionLocal
from app.models.component import Component


# Locate the project root directory
PROJECT_ROOT = Path(__file__).resolve().parent.parent

# Locate the JSON component catalog
COMPONENT_FILE = (
    PROJECT_ROOT
    / "data"
    / "components"
    / "component_catalog.json"
)


def seed_components():
    db = SessionLocal()

    try:
        # Read component data from JSON
        with COMPONENT_FILE.open("r", encoding="utf-8") as file:
            data = json.load(file)

        components = data.get("components", [])

        if not components:
            print("No components found in JSON file.")
            return

        inserted_count = 0
        updated_count = 0

        for item in components:

            # Check whether this component already exists
            existing_component = (
                db.query(Component)
                .filter(
                    Component.component_id == item["component_id"]
                )
                .first()
            )

            if existing_component:
                # Update existing component
                existing_component.component_name = item["component_name"]
                existing_component.category = item["category"]
                existing_component.status = item.get(
                    "status", "needs_confirmation"
                )

                updated_count += 1

            else:
                # Create a new database record
                new_component = Component(
                    component_id=item["component_id"],
                    component_name=item["component_name"],
                    category=item["category"],
                    status=item.get(
                        "status", "needs_confirmation"
                    ),
                    description=item.get("description"),
                    camera_number=item.get("camera_number")
                )

                db.add(new_component)
                inserted_count += 1

        # Save all database changes
        db.commit()

        print("Component import completed successfully!")
        print("Total components in JSON:", len(components))
        print("New components inserted:", inserted_count)
        print("Existing components updated:", updated_count)

    except Exception as error:
        db.rollback()
        print("Component import failed!")
        print("Error:", error)

    finally:
        db.close()


if __name__ == "__main__":
    seed_components()

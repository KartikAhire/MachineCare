
import os
from pathlib import Path
from dotenv import load_dotenv

# Find the backend folder
BASE_DIR = Path(__file__).resolve().parents[2]

# Find the .env file inside backend
ENV_FILE = BASE_DIR / ".env"

# Load environment variables
load_dotenv(ENV_FILE)

# Read the database URL
DATABASE_URL = os.getenv("DATABASE_URL")

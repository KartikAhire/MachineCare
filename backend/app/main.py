
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.errors import router as errors_router
from app.api.routes.components import router as components_router
from app.api.routes.troubleshooting import router as troubleshooting_router
from app.api.routes.machine_workflow import router as workflow_router
from app.api.routes.incidents import router as incidents_router


app = FastAPI(
    title="Industrial Machine Error Resolution System",
    description=(
        "A local machine troubleshooting, "
        "component learning and operator guidance application"
    ),
    version="1.0.0"
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://machinecare-frontend.onrender.com"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return {
        "application": "Industrial Machine Error Resolution System",
        "message": "Application is running",
        "status": "success"
    }


@app.get("/health")
def health_check():
    return {
        "application": "Machine Error Resolution System",
        "status": "healthy"
    }


app.include_router(errors_router)
app.include_router(components_router)
app.include_router(troubleshooting_router)
app.include_router(workflow_router)
app.include_router(incidents_router)

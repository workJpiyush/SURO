"""
SURO - Smart Urban Resource Optimizer
Main FastAPI Application
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
import uvicorn

# Load environment variables from .env file
from dotenv import load_dotenv
load_dotenv()

# Import route handlers
from routes.dashboard import router as dashboard_router
from routes.transport import router as transport_router
from routes.food import router as food_router
from routes.waste import router as waste_router
from routes.energy import router as energy_router

# Initialize FastAPI app
app = FastAPI(
    title="SURO API",
    description="Smart Urban Resource Optimizer - Real-time city resource management API",
    version="1.0.0"
)

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(dashboard_router, prefix="/dashboard", tags=["Dashboard"])
app.include_router(transport_router, prefix="/transport", tags=["Transport"])
app.include_router(food_router, prefix="/food", tags=["Food"])
app.include_router(waste_router, prefix="/waste", tags=["Waste"])
app.include_router(energy_router, prefix="/energy", tags=["Energy"])

# Health check endpoint
@app.get("/health")
async def health_check():
    """API health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "message": "SURO API is running"
    }

@app.get("/")
async def root():
    """Root endpoint with API info"""
    return {
        "name": "SURO - Smart Urban Resource Optimizer",
        "version": "1.0.0",
        "description": "Real-time city resource management system",
        "endpoints": {
            "health": "/health",
            "docs": "/docs",
            "redoc": "/redoc"
        }
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )

"""
Dashboard routes - provides system-wide summary
"""

from fastapi import APIRouter
from models import (
    DashboardSummary,
    DashboardTransportSummary,
    DashboardFoodSummary,
    DashboardWasteSummary,
    DashboardEnergySummary
)
from datetime import datetime

router = APIRouter()

@router.get("/summary")
async def get_dashboard_summary():
    """
    Get overall dashboard summary with data from all modules
    Returns data that matches the frontend Dashboard expectations
    """
    
    return {
        "timestamp": datetime.utcnow().isoformat(),
        "transport": {
            "routes_optimized": 12,
            "total_distance_saved_km": 45.3,
            "fuel_saved_liters": 15.2,
            "co2_reduced_kg": 39.5
        },
        "food": {
            "kg_redistributed_today": 128.5,
            "meals_saved": 324,
            "waste_reduced_pct": 23.5,
            "active_transfers": 8
        },
        "waste": {
            "bins_critical": 3,
            "collections_today": 5,
            "avg_fill_pct": 62.4
        },
        "energy": {
            "peak_kw": 850,
            "demand_alerts": 2,
            "current_demand_mwh": 850.5,
            "renewable_percentage": 42.3,
            "grid_health": "stable"
        },
        "alerts": [
            {
                "severity": "high",
                "msg": "Waste bin at Downtown Core is 92% full - urgent collection needed"
            },
            {
                "severity": "medium",
                "msg": "High energy demand expected during peak hours (6-9 PM)"
            },
            {
                "severity": "low",
                "msg": "Transport route optimization saved 15.2L of fuel today"
            }
        ],
        "overall_sustainability_score": 78.5
    }

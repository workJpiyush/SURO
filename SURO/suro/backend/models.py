"""
Data models and schemas for SURO API
"""

from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from datetime import datetime

# ============ TRANSPORT MODELS ============
class TransportRoute(BaseModel):
    optimized_route: List[str] = Field(..., description="List of stops in optimal order")
    total_distance_km: float = Field(..., description="Total distance in kilometers")
    estimated_time_min: int = Field(..., description="Estimated time in minutes")
    fuel_saved_liters: float = Field(..., description="Fuel saved compared to standard route")
    co2_reduced_kg: float = Field(..., description="CO2 emissions reduced in kg")

class TrafficData(BaseModel):
    road_id: str
    road_name: str
    congestion_level: str = Field(..., description="low, medium, high")
    avg_speed_kmh: float
    vehicles_count: int

class TransportOptimizationResponse(BaseModel):
    optimized_route: List[str]
    total_distance_km: float
    estimated_time_min: int
    fuel_saved_liters: float
    co2_reduced_kg: float

# ============ FOOD MODELS ============
class SurplusFood(BaseModel):
    id: str
    source: str = Field(..., description="e.g., 'Restaurant A', 'Market B'")
    food_type: str
    quantity_kg: float
    status: str = Field(..., description="Pending, In Transit, Delivered")
    pickup_location: str
    delivery_location: str
    estimated_kg_to_save: float

class FoodStats(BaseModel):
    total_redistributed_kg: float
    meals_saved: int
    waste_reduced_pct: float = Field(..., description="Percentage reduction in food waste")
    active_transfers: int
    partner_organizations: int

# ============ WASTE MODELS ============
class BinStatus(BaseModel):
    zone: str = Field(..., description="Zone identifier")
    current_fill_pct: float = Field(..., ge=0, le=100, description="Fill percentage 0-100")
    hours_to_full: int = Field(..., description="Hours until bin is full")
    needs_collection: bool
    last_emptied: Optional[str] = None
    collection_priority: str = Field(..., description="low, medium, high, urgent")

# ============ ENERGY MODELS ============
class EnergyForecast(BaseModel):
    hour: int
    predicted_demand_mwh: float
    forecast_load: str = Field(..., description="low, medium, high")
    renewable_percentage: float

class HourlyTrend(BaseModel):
    hour: str
    demand_mwh: float
    renewable_mwh: float
    grid_load: str = Field(..., description="low, medium, high")

# ============ DASHBOARD MODELS ============
class DashboardTransportSummary(BaseModel):
    routes_optimized: int
    total_distance_saved_km: float
    fuel_saved_liters: float
    co2_reduced_kg: float

class DashboardFoodSummary(BaseModel):
    kg_redistributed_today: float
    meals_saved: int
    waste_reduced_pct: float
    active_transfers: int

class DashboardWasteSummary(BaseModel):
    critical_bins: int
    avg_fill_pct: float
    collections_scheduled: int

class DashboardEnergySummary(BaseModel):
    current_demand_mwh: float
    renewable_percentage: float
    grid_health: str
    peak_hour_forecast: str

class DashboardSummary(BaseModel):
    timestamp: str
    transport: DashboardTransportSummary
    food: DashboardFoodSummary
    waste: DashboardWasteSummary
    energy: DashboardEnergySummary
    overall_sustainability_score: float = Field(..., ge=0, le=100)

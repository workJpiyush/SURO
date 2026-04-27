"""
Food redistribution routes
Handles surplus food tracking and redistribution management
"""

from fastapi import APIRouter
from typing import List
from models import SurplusFood, FoodStats

router = APIRouter()

@router.get("/surplus", response_model=List[SurplusFood])
async def get_surplus_food():
    """
    Get list of surplus food available for redistribution
    
    **Integration Guide:**
    Connect to food waste sources and recipients:
    
    Option 1: Integrate with Food Waste Management Platforms
    - OLIO (Community-based food sharing)
    - API: https://www.olio.today
    - Get surplus food listings from restaurants, grocers
    
    Option 2: Connect with Restaurant/Supermarket Systems
    - POS system integration to detect surplus inventory
    - Shelf-life tracking systems
    - Your custom database of food sources
    
    Option 3: Third-party Food Sharing APIs
    - Too Good To Go API
    - LocalGood API
    - Community food banks database
    
    Option 4: Real-time IoT Integration
    - Smart refrigerators detecting expiring items
    - Inventory management systems
    - Temperature/freshness sensors
    
    Data to provide:
    - Food type and quantity (kg)
    - Current location and pickup constraints
    - Destination/recipient organization
    - Pickup and delivery time windows
    - Preservation requirements
    
    Returns: List of available food surplus items with transfer details
    """
    
    surplus_items = [
        SurplusFood(
            id="food_001",
            source="Central Restaurant Group",
            food_type="Prepared Meals",
            quantity_kg=35.5,
            status="Pending",
            pickup_location="Downtown Restaurant Hub",
            delivery_location="Community Food Bank - Zone A",
            estimated_kg_to_save=35.5
        ),
        SurplusFood(
            id="food_002",
            source="Fresh Market North",
            food_type="Vegetables & Produce",
            quantity_kg=42.3,
            status="In Transit",
            pickup_location="Central Market District",
            delivery_location="Food Charity Center",
            estimated_kg_to_save=42.3
        ),
        SurplusFood(
            id="food_003",
            source="Bakery & Pastry Co",
            food_type="Baked Goods",
            quantity_kg=18.7,
            status="Delivered",
            pickup_location="Shopping District",
            delivery_location="Community Shelter",
            estimated_kg_to_save=18.7
        ),
        SurplusFood(
            id="food_004",
            source="Supermarket XYZ",
            food_type="Dairy & Frozen",
            quantity_kg=56.2,
            status="Pending",
            pickup_location="Suburban Store Location",
            delivery_location="School Meal Program",
            estimated_kg_to_save=56.2
        ),
    ]
    
    return surplus_items

@router.get("/stats", response_model=FoodStats)
async def get_food_statistics():
    """
    Get food redistribution statistics and impact metrics
    
    **Integration Guide:**
    Track and aggregate food redistribution data:
    
    Data Collection:
    1. Quantity Tracking
       - Weight of food redistributed (kg)
       - Item count and types
       - Cost value avoided
    
    2. Impact Metrics
       - Meals generated from surplus
       - Number of people fed
       - Waste reduction percentage
    
    3. Partner Integration
       - Active food bank partnerships
       - Charity organization networks
       - Community food programs
    
    4. Real-time Updates
       - Webhook from partner systems
       - Database queries for active transfers
       - IoT sensors for pickup/delivery confirmation
    
    Returns: Statistics on food redistribution activities and environmental impact
    """
    
    stats = FoodStats(
        total_redistributed_kg=1245.8,
        meals_saved=3124,
        waste_reduced_pct=23.5,
        active_transfers=8,
        partner_organizations=12
    )
    
    return stats

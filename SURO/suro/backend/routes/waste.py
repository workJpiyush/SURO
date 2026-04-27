"""
Waste management routes
Handles trash bin monitoring and collection optimization
"""

from fastapi import APIRouter
from typing import List
from models import BinStatus

router = APIRouter()

@router.get("/status", response_model=List[BinStatus])
async def get_waste_status():
    """
    Get real-time status of waste bins across city zones
    
    **Integration Guide:**
    Connect to IoT sensors and waste management systems:
    
    Option 1: IoT Sensor Integration
    - Ultrasonic/weight sensors in trash bins
    - Real-time fill level data via MQTT or HTTP
    - GPS tracking for bin locations
    
    Recommended IoT Platforms:
    - Arduino IoT Cloud
    - AWS IoT Core
    - Azure IoT Hub
    - Google Cloud IoT
    
    Option 2: Waste Management Company APIs
    - Waste management service provider systems
    - Collection schedule management
    - Historical bin capacity data
    
    Option 3: Smart City Platforms
    - Cisco Connected Waste System
    - IBM Intelligent Operations Center
    - GE Predix Waste Management
    
    Option 4: Custom Implementation
    - Mobile app for manual input
    - Computer vision for fill level estimation
    - RFID tags on bins
    
    Data to Provide:
    - Zone identifier (geographic area)
    - Current fill percentage (0-100)
    - Estimated time to full capacity
    - Collection urgency level
    - Last collection timestamp
    - Bin capacity and type
    
    Real-time Updates:
    - Update every 15 seconds for critical bins
    - Every 5 minutes for normal monitoring
    - Webhook alerts when fill > 80%
    
    Returns: List of all bins with current status and collection priority
    """
    
    bin_statuses = [
        BinStatus(
            zone="Downtown Core",
            current_fill_pct=92.5,
            hours_to_full=0.5,
            needs_collection=True,
            last_emptied="2026-04-25T14:30:00",
            collection_priority="urgent"
        ),
        BinStatus(
            zone="Residential Zone A",
            current_fill_pct=65.3,
            hours_to_full=8,
            needs_collection=False,
            last_emptied="2026-04-25T10:00:00",
            collection_priority="medium"
        ),
        BinStatus(
            zone="Shopping District",
            current_fill_pct=88.7,
            hours_to_full=1.5,
            needs_collection=True,
            last_emptied="2026-04-24T16:45:00",
            collection_priority="high"
        ),
        BinStatus(
            zone="Industrial Park",
            current_fill_pct=45.2,
            hours_to_full=18,
            needs_collection=False,
            last_emptied="2026-04-24T08:00:00",
            collection_priority="low"
        ),
        BinStatus(
            zone="Park & Recreation",
            current_fill_pct=72.1,
            hours_to_full=5,
            needs_collection=False,
            last_emptied="2026-04-25T09:15:00",
            collection_priority="medium"
        ),
        BinStatus(
            zone="Transit Hub",
            current_fill_pct=81.3,
            hours_to_full=2,
            needs_collection=True,
            last_emptied="2026-04-25T11:30:00",
            collection_priority="high"
        ),
    ]
    
    return bin_statuses

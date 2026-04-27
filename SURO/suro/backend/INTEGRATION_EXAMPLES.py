"""
EXAMPLE: Real API Integration Examples

This file shows code snippets for integrating real data sources
into your SURO backend. Copy and adapt these examples to connect
your actual data providers.

⭐ These are OPTIONAL examples - use the ones relevant to your hackathon!
"""

# ============================================================================
# 1. GOOGLE MAPS INTEGRATION (Traffic & Route Optimization)
# ============================================================================

"""
SETUP:
1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable: Maps SDK, Routes API, Distance Matrix API
4. Create API Key credentials
5. Add to .env: GOOGLE_MAPS_API_KEY=your_key
6. Install: pip install googlemaps

MONTHLY FREE TIER: $300 credit (plenty for hackathon testing)
"""

def google_maps_example():
    import googlemaps
    from datetime import datetime
    
    gmaps = googlemaps.Client(key='YOUR_GOOGLE_MAPS_API_KEY')
    
    # Get traffic-aware route
    now = datetime.now()
    routes = gmaps.directions(
        origin="Central Hub",
        destination="Final Destination",
        mode="driving",
        departure_time=now,
        traffic_model='best_guess'
    )
    
    # Extract metrics
    distance = routes[0]['legs'][0]['distance']['value']  # meters
    duration = routes[0]['legs'][0]['duration']['value']  # seconds
    duration_in_traffic = routes[0]['legs'][0]['duration_in_traffic']['value']
    
    print(f"Distance: {distance/1000}km")
    print(f"Normal time: {duration/60}min")
    print(f"With traffic: {duration_in_traffic/60}min")
    
    return {
        'distance_km': distance / 1000,
        'time_min': duration_in_traffic / 60
    }

# ============================================================================
# 2. NREL SOLAR FORECASTING (Energy - Renewable Prediction)
# ============================================================================

"""
SETUP:
1. Go to https://developer.nrel.gov/
2. Sign up for free account
3. Get API key for PVWatts API
4. Add to .env: NREL_API_KEY=your_key
5. Install: pip install requests
"""

def nrel_solar_forecast_example():
    import requests
    from datetime import datetime, timedelta
    
    BASE_URL = "https://developer.nrel.gov/api/pvwatts/v6.json"
    
    api_key = "YOUR_NREL_API_KEY"
    
    # Solar panel system details for your city
    params = {
        'api_key': api_key,
        'system_capacity': 10,  # 10 kW system
        'losses': 14,  # % losses
        'array_type': 1,  # Fixed open rack
        'tilt': 25,  # Tilt angle
        'azimuth': 180,  # South facing
        'lat': 40.7128,  # Your city latitude
        'lon': -74.0060,  # Your city longitude
    }
    
    response = requests.get(BASE_URL, params=params)
    data = response.json()
    
    # Get hourly solar output
    hourly_output = data['outputs']['ac']  # AC power output in watts
    
    # Create forecast
    forecast = []
    for hour, output in enumerate(hourly_output[:24]):
        forecast.append({
            'hour': hour,
            'solar_mwh': output / 1_000_000,
            'renewable_percentage': min(100, (output / 10000) * 100)
        })
    
    return forecast

# ============================================================================
# 3. OPENWEATHER WEATHER DATA (Energy - Demand Prediction)
# ============================================================================

"""
SETUP:
1. Go to https://openweathermap.org/api
2. Create free account
3. Get API key
4. Add to .env: OPENWEATHER_API_KEY=your_key
5. Install: pip install requests
"""

def openweather_forecast_example():
    import requests
    
    api_key = "YOUR_OPENWEATHER_API_KEY"
    city = "New York"
    
    # Get 5-day forecast
    url = "https://api.openweathermap.org/data/2.5/forecast"
    
    params = {
        'q': city,
        'appid': api_key,
        'units': 'metric'
    }
    
    response = requests.get(url, params=params)
    data = response.json()
    
    # Extract weather data for energy forecasting
    forecasts = []
    for item in data['list']:
        forecasts.append({
            'datetime': item['dt_txt'],
            'temp': item['main']['temp'],
            'humidity': item['main']['humidity'],
            'cloudiness': item['clouds']['all'],  # % cloud cover
            'wind_speed': item['wind']['speed'],
            # Higher temp = more AC demand
            # Lower cloud = more solar generation
        })
    
    return forecasts

# ============================================================================
# 4. IOT MQTT SENSOR DATA (Waste - Real-time Bin Monitoring)
# ============================================================================

"""
SETUP:
1. Install: pip install paho-mqtt
2. Set up MQTT broker (use free public broker like mosquitto.org)
3. Configure IoT devices to publish to broker
4. Subscribe to topics from backend

MQTT Topic Structure:
waste/bins/{zone}/{bin_id}/fill_level
waste/bins/{zone}/{bin_id}/status
"""

def mqtt_waste_monitoring_example():
    import paho.mqtt.client as mqtt
    import json
    import asyncio
    from datetime import datetime
    
    # Global storage for latest bin data
    bin_data = {}
    
    def on_connect(client, userdata, flags, rc):
        print(f"Connected with code {rc}")
        # Subscribe to all waste bin topics
        client.subscribe("waste/bins/+/+/fill_level")
    
    def on_message(client, userdata, msg):
        # Parse incoming sensor data
        topic = msg.topic
        payload = json.loads(msg.payload.decode())
        
        # Extract zone and bin id from topic
        # Example: waste/bins/downtown/bin_001/fill_level
        parts = topic.split('/')
        zone = parts[2]
        bin_id = parts[3]
        
        # Store in global dict (replace with database in production)
        if zone not in bin_data:
            bin_data[zone] = {}
        
        bin_data[zone][bin_id] = {
            'fill_percentage': payload['fill_pct'],
            'timestamp': datetime.now().isoformat(),
            'last_emptied': payload.get('last_emptied'),
        }
        
        # Alert if critical
        if payload['fill_pct'] > 85:
            send_collection_alert(zone, bin_id, payload['fill_pct'])
    
    # Create client and set callbacks
    client = mqtt.Client("SURO_Backend")
    client.on_connect = on_connect
    client.on_message = on_message
    
    # Connect to public MQTT broker
    client.connect("mqtt.mosquitto.org", 1883, 60)
    
    # Start listening
    client.loop_start()
    
    # Use in FastAPI endpoint
    async def get_waste_status():
        return bin_data

# ============================================================================
# 5. RESTAURANT POS INTEGRATION (Food - Surplus Tracking)
# ============================================================================

"""
SETUP (Example: Toast POS System):
1. Contact restaurants using Toast POS
2. Request API access
3. Get API credentials
4. Query their inventory regularly
5. Filter items near expiry

Similar APIs:
- Square (Square.com)
- Toast (Toast.com)
- TouchBistro (TouchBistro.com)
"""

def restaurant_pos_integration_example():
    import requests
    from datetime import datetime, timedelta
    
    # Toast API Example
    TOAST_LOCATION_ID = "your_location_id"
    TOAST_API_TOKEN = "your_api_token"
    
    headers = {
        'Authorization': f'Bearer {TOAST_API_TOKEN}',
        'Content-Type': 'application/json'
    }
    
    # Get current inventory
    response = requests.get(
        f'https://api.toasttab.com/v1/locations/{TOAST_LOCATION_ID}/inventory',
        headers=headers
    )
    
    inventory = response.json()['items']
    
    # Filter items expiring soon
    surplus_food = []
    for item in inventory:
        expiry = datetime.fromisoformat(item['expiry_date'])
        hours_to_expiry = (expiry - datetime.now()).total_seconds() / 3600
        
        if 0 < hours_to_expiry < 24:  # Expiring within 24 hours
            surplus_food.append({
                'id': item['id'],
                'name': item['name'],
                'quantity_kg': item['quantity'],
                'expiry': item['expiry_date'],
                'location': "Restaurant name",
            })
    
    return surplus_food

# ============================================================================
# 6. LOCAL UTILITY API (Energy - Real-time Grid Data)
# ============================================================================

"""
SETUP:
1. Contact your local electricity provider
2. Ask for API access to real-time grid data
3. Most utilities provide:
   - Current grid load (MW)
   - Renewable percentage
   - Demand forecast
   - Real-time pricing

Example (conceptual - adjust for your utility):
"""

def utility_api_example():
    import requests
    
    UTILITY_API_URL = "https://your-utility.com/api/grid-status"
    API_KEY = "your_utility_api_key"
    
    headers = {'Authorization': f'Bearer {API_KEY}'}
    
    # Get real-time grid data
    response = requests.get(UTILITY_API_URL, headers=headers)
    
    grid_data = response.json()
    
    return {
        'current_demand_mw': grid_data['total_load_mw'],
        'renewable_percentage': grid_data['renewable_pct'],
        'wind_generation_mw': grid_data['wind_mw'],
        'solar_generation_mw': grid_data['solar_mw'],
        'forecast_next_hour_mw': grid_data['next_hour_forecast'],
    }

# ============================================================================
# 7. DATABASE INTEGRATION (All Modules)
# ============================================================================

"""
SETUP:
1. Install: pip install sqlalchemy psycopg2
2. Set up PostgreSQL database
3. Define tables for historical data
4. Query and cache data
"""

def database_integration_example():
    from sqlalchemy import create_engine, Column, String, Float, DateTime
    from sqlalchemy.orm import sessionmaker
    from sqlalchemy.ext.declarative import declarative_base
    from datetime import datetime, timedelta
    
    # Database connection
    DATABASE_URL = "postgresql://user:password@localhost/suro_db"
    engine = create_engine(DATABASE_URL)
    SessionLocal = sessionmaker(bind=engine)
    
    Base = declarative_base()
    
    # Define table
    class BinStatus(Base):
        __tablename__ = "bin_status"
        
        id = Column(String, primary_key=True)
        zone = Column(String)
        fill_percentage = Column(Float)
        timestamp = Column(DateTime, default=datetime.utcnow)
    
    # Create table
    Base.metadata.create_all(engine)
    
    # Query recent data
    def get_bin_status():
        db = SessionLocal()
        try:
            # Get status from last 24 hours
            results = db.query(BinStatus).filter(
                BinStatus.timestamp > datetime.utcnow() - timedelta(hours=24)
            ).all()
            return results
        finally:
            db.close()
    
    return get_bin_status()

# ============================================================================
# HOW TO USE THESE EXAMPLES IN YOUR ROUTES
# ============================================================================

"""
1. Choose which APIs/integrations fit your city/hackathon
2. Get API credentials/setup
3. Add to .env file
4. Replace mock data in routes with actual API calls
5. Add error handling and caching

Example modification to routes/waste.py:

from fastapi import APIRouter
from typing import List
from models import BinStatus
import requests  # Add import

router = APIRouter()

@router.get("/status", response_model=List[BinStatus])
async def get_waste_status():
    # Replace mock with real data
    try:
        # Option 1: Call IoT API
        response = requests.get(
            "https://your-iot-api.com/bins",
            headers={'Authorization': 'Bearer TOKEN'}
        )
        real_bins = response.json()
        
        # Convert to BinStatus
        return [
            BinStatus(
                zone=bin['location'],
                current_fill_pct=bin['fill'],
                hours_to_full=calculate_hours(bin),
                needs_collection=bin['fill'] > 80,
            )
            for bin in real_bins
        ]
    
    except Exception as e:
        # Fallback to mock if API fails
        print(f"API Error: {e}")
        return get_mock_data()
"""

if __name__ == "__main__":
    print("🔌 SURO API Integration Examples")
    print("Copy snippets from this file to integrate real data!")
    print("\n✅ Choose your data sources and modify the routes accordingly")

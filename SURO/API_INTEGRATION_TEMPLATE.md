# 📡 API Integration Template - SURO Backend

## How to Use This File

1. **Get your API keys** from `COMPLETE_API_SETUP.md`
2. **Add them to** `backend/.env` file
3. **Uncomment and update** the relevant functions below
4. **Restart the backend** to see real data

---

## 1. 🌤️ OpenWeather Integration (Energy Module)

### In `backend/routes/energy.py`, ADD this code:

```python
from fastapi import APIRouter
import requests
import os
from datetime import datetime
from models import EnergyForecast, HourlyTrend

router = APIRouter()

# =====================================================
# REAL API: OpenWeather Integration
# =====================================================
# Get your free API key at: https://openweathermap.org/api
# Free tier: 1,000,000 calls/month

@router.get("/forecast", response_model=list[EnergyForecast])
async def get_energy_forecast():
    """
    Get 24-hour energy demand forecast using real weather data from OpenWeather
    """
    
    OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "YOUR_KEY_HERE")
    
    if OPENWEATHER_API_KEY == "YOUR_KEY_HERE" or not OPENWEATHER_API_KEY:
        # Fallback to mock data if no API key
        return get_mock_forecast()
    
    try:
        # Get 5-day weather forecast for New York (or your city)
        weather_url = "https://api.openweathermap.org/data/2.5/forecast"
        params = {
            'q': 'New York',  # CHANGE THIS to your city
            'appid': OPENWEATHER_API_KEY,
            'units': 'metric'  # Celsius
        }
        
        response = requests.get(weather_url, params=params)
        weather_data = response.json()
        
        forecast = []
        for i, item in enumerate(weather_data['list'][:8]):  # Next 24 hours (3-hour intervals)
            temp = item['main']['temp']
            clouds = item['clouds']['all']  # Cloud cover 0-100%
            humidity = item['main']['humidity']
            
            # Energy demand model based on weather:
            # - Cold weather = heating demand increases
            # - Hot weather = cooling demand increases
            # - Cloud cover = affects solar generation
            
            base_demand_mwh = 750  # Base demand in MW
            
            # Temperature impact (deviation from 20°C舒适温度)
            temp_impact = abs(temp - 20) * 12
            
            # Humidity impact
            humidity_impact = humidity * 0.5
            
            # Cloud cover impact on solar (lower solar = higher demand)
            solar_reduction = (clouds / 100) * 0.3
            
            # Calculate final demand
            total_demand = base_demand_mwh + temp_impact + humidity_impact
            
            # Calculate renewable percentage (affected by clouds)
            base_renewable = 45  # Base renewable percentage
            solar_contribution = (100 - clouds) * 0.25
            renewable_pct = min(75, base_renewable + solar_contribution)
            
            # Determine load level
            if total_demand > 900:
                load = "high"
            elif total_demand > 800:
                load = "medium"
            else:
                load = "low"
            
            hour = int(item['dt_txt'].split(' ')[1].split(':')[0])
            
            forecast.append({
                'hour': hour,
                'predicted_demand_mwh': round(total_demand, 1),
                'forecast_load': load,
                'renewable_percentage': round(renewable_pct, 1)
            })
        
        return forecast
        
    except Exception as e:
        print(f"OpenWeather API error: {e}")
        return get_mock_forecast()


def get_mock_forecast():
    """Fallback mock data if API fails"""
    return [
        EnergyForecast(hour=0, predicted_demand_mwh=620.5, forecast_load="low", renewable_percentage=35.2),
        EnergyForecast(hour=6, predicted_demand_mwh=720.2, forecast_load="medium", renewable_percentage=42.3),
        EnergyForecast(hour=12, predicted_demand_mwh=920.5, forecast_load="high", renewable_percentage=55.8),
        EnergyForecast(hour=18, predicted_demand_mwh=850.3, forecast_load="high", renewable_percentage=48.2),
        EnergyForecast(hour=23, predicted_demand_mwh=680.1, forecast_load="medium", renewable_percentage=36.5),
    ]
```

---

## 2. 🗺️ Google Maps Integration (Transport Module)

### In `backend/routes/transport.py`, ADD this code:

```python
from fastapi import APIRouter, Query
import googlemaps
from datetime import datetime
import os
from models import TransportOptimizationResponse, TrafficData

router = APIRouter()

# =====================================================
# REAL API: Google Maps Integration
# =====================================================
# Get your API key at: https://console.cloud.google.com/
# Enable: Maps JavaScript API, Routes API, Distance Matrix API
# Free tier: $300/month credit

gmaps = None  # Initialize client

def get_gmaps_client():
    global gmaps
    if gmaps is None:
        API_KEY = os.getenv("GOOGLE_MAPS_API_KEY", "YOUR_KEY_HERE")
        if API_KEY != "YOUR_KEY_HERE" and API_KEY:
            gmaps = googlemaps.Client(key=API_KEY)
    return gmaps

@router.get("/optimize")
async def get_optimized_route(
    origin: str = Query("Central Hub", description="Starting location"),
    stops: int = Query(5, ge=1, le=20, description="Number of stops"),
):
    """
    Get optimized delivery route using real Google Maps data
    """
    
    client = get_gmaps_client()
    
    if not client:
        # Fallback to mock data
        return {
            "optimized_route": ["Central Hub", "Zone A", "Zone B", "Zone C", "Central Hub"],
            "total_distance_km": 42.5,
            "estimated_time_min": 65,
            "fuel_saved_liters": 8.3,
            "co2_reduced_kg": 21.5
        }
    
    try:
        # Define delivery zones (example locations)
        destinations = [
            "Downtown New York",
            "Midtown Manhattan", 
            "Brooklyn Heights",
            "Williamsburg",
            "Long Island City"
        ]
        
        # Get optimized route using Google Maps
        waypoints = "|".join(destinations[:stops])
        
        directions_result = gmaps.directions(
            origin=origin,
            destination=origin,  # Return to start
            waypoints=waypoints,
            optimize_waypoints=True,
            departure_time=datetime.now(),
            traffic_model='best_guess'
        )
        
        if directions_result:
            route = directions_result[0]
            total_distance = 0
            total_duration = 0
            optimized_order = []
            
            for leg in route['legs']:
                total_distance += leg['distance']['value']
                total_duration += leg['duration_in_traffic']['value']
                optimized_order.append(leg['start_address'])
            
            # Add return to origin
            optimized_order.append(origin)
            
            return {
                "optimized_route": optimized_order,
                "total_distance_km": round(total_distance / 1000, 1),
                "estimated_time_min": round(total_duration / 60),
                "fuel_saved_liters": round((total_distance / 1000) * 0.08, 1),  # ~8L/100km
                "co2_reduced_kg": round((total_distance / 1000) * 0.21, 1)  # ~210g/km CO2
            }
        
    except Exception as e:
        print(f"Google Maps API error: {e}")
    
    # Fallback if API fails
    return {
        "optimized_route": ["Central Hub", "Zone A", "Zone B", "Zone C", "Central Hub"],
        "total_distance_km": 42.5,
        "estimated_time_min": 65,
        "fuel_saved_liters": 8.3,
        "co2_reduced_kg": 21.5
    }

@router.get("/live-traffic")
async def get_live_traffic():
    """
    Get real-time traffic data from Google Maps
    """
    
    client = get_gmaps_client()
    
    if not client:
        # Fallback to mock data
        return [
            TrafficData(road_id="road_001", road_name="Main Street", congestion_level="medium", avg_speed_kmh=35.5, vehicles_count=245),
            TrafficData(road_id="road_002", road_name="Highway Express", congestion_level="low", avg_speed_kmh=75.2, vehicles_count=89),
        ]
    
    try:
        # Define key routes to monitor
        routes = [
            {"origin": "Times Square, NY", "destination": "Central Park, NY"},
            {"origin": "Wall Street, NY", "destination": "Brooklyn Bridge, NY"},
            {"origin": "Grand Central, NY", "destination": "Penn Station, NY"},
        ]
        
        traffic_data = []
        
        for i, route in enumerate(routes):
            directions = gmaps.directions(
                origin=route["origin"],
                destination=route["destination"],
                departure_time=datetime.now(),
                traffic_model='best_guess'
            )
            
            if directions:
                leg = directions[0]['legs'][0]
                distance_m = leg['distance']['value']
                duration_s = leg['duration']['value']
                duration_traffic_s = leg['duration_in_traffic']['value']
                
                # Calculate average speed
                avg_speed_kmh = (distance_m / 1000) / (duration_s / 3600)
                
                # Determine congestion level
                ratio = duration_traffic_s / duration_s if duration_s > 0 else 1
                if ratio > 1.5:
                    congestion = "high"
                elif ratio > 1.2:
                    congestion = "medium"
                else:
                    congestion = "low"
                
                traffic_data.append({
                    "road_id": f"route_{i+1}",
                    "road_name": f"{route['origin'].split(',')[0]} → {route['destination'].split(',')[0]}",
                    "congestion_level": congestion,
                    "avg_speed_kmh": round(avg_speed_kmh, 1),
                    "vehicles_count": estimate_vehicles(distance_m)
                })
        
        return traffic_data
        
    except Exception as e:
        print(f"Google Maps traffic error: {e}")
        return [
            TrafficData(road_id="road_001", road_name="Main Street", congestion_level="medium", avg_speed_kmh=35.5, vehicles_count=245),
        ]

def estimate_vehicles(distance_m):
    """Estimate vehicle count based on road length"""
    # Rough estimate: 1 vehicle per 10m at peak times
    return max(50, min(500, distance_m // 10))
```

---

## 3. ☀️ NREL Solar Integration (Energy Module)

```python
@router.get("/hourly-trend")
async def get_hourly_trend():
    """
    Get solar generation data from NREL PVWatts API
    """
    
    NREL_API_KEY = os.getenv("NREL_API_KEY", "YOUR_KEY_HERE")
    
    if NREL_API_KEY == "YOUR_KEY_HERE" or not NREL_API_KEY:
        return get_mock_trend()
    
    try:
        # NREL PVWatts API for solar generation
        url = "https://developer.nrel.gov/api/pvwatts/v6.json"
        params = {
            'api_key': NREL_API_KEY,
            'lat': 40.7128,  # New York latitude
            'lon': -74.0060,  # New York longitude
            'system_capacity': 10,  # 10kW system
            'module_type': 0,  # Standard module
            'losses': 14,  # 14% system losses
            'array_type': 1,  # Fixed open rack
            'tilt': 25,  # Tilt angle
            'azimuth': 180  # South facing
        }
        
        response = requests.get(url, params=params)
        data = response.json()
        
        if 'outputs' in data:
            hourly_output = data['outputs']['ac_monthly'][:24]
            
            trends = []
            for i, mw in enumerate(hourly_output):
                demand = 800 + (mw * 50)  # Base demand + solar contribution
                trends.append({
                    'hour': f"{i:02d}:00",
                    'demand_mwh': round(demand, 1),
                    'renewable_mwh': round(mw * 50, 1),
                    'grid_load': 'high' if demand > 900 else 'medium' if demand > 750 else 'low'
                })
            
            return trends
        
    except Exception as e:
        print(f"NREL API error: {e}")
    
    return get_mock_trend()

def get_mock_trend():
    """Fallback mock trend data"""
    return [
        HourlyTrend(hour="00:00", demand_mwh=620.5, renewable_mwh=218.2, grid_load="low"),
        HourlyTrend(hour="06:00", demand_mwh=720.2, renewable_mwh=304.5, grid_load="medium"),
        HourlyTrend(hour="12:00", demand_mwh=920.5, renewable_mwh=513.7, grid_load="high"),
        HourlyTrend(hour="18:00", demand_mwh=850.3, renewable_mwh=408.1, grid_load="high"),
        HourlyTrend(hour="23:00", demand_mwh=680.1, renewable_mwh=248.6, grid_load="medium"),
    ]
```

---

## 4. 📡 IoT MQTT Integration (Waste Module)

```python
# Install: pip install paho-mqtt
from fastapi import APIRouter
import paho.mqtt.client as mqtt
import json
import threading

router = APIRouter()

# Global storage for bin data
bin_data = {
    "Downtown Core": {"fill_pct": 65, "hours_to_full": 12},
    "Residential Zone A": {"fill_pct": 45, "hours_to_full": 24},
    "Shopping District": {"fill_pct": 82, "hours_to_full": 4},
}

# MQTT callback
def on_connect(client, userdata, flags, rc):
    print(f"MQTT Connected with result code {rc}")
    client.subscribe("suro/bins/+/fill_level")

def on_message(client, userdata, msg):
    try:
        payload = json.loads(msg.payload)
        topic_parts = msg.topic.split('/')
        zone = topic_parts[2] if len(topic_parts) > 2 else "unknown"
        
        bin_data[zone] = {
            "fill_pct": payload.get("fill_pct", 50),
            "hours_to_full": payload.get("hours_to_full", 12),
            "last_updated": payload.get("timestamp", "unknown")
        }
    except Exception as e:
        print(f"MQTT message error: {e}")

# Start MQTT client in background
mqtt_client = mqtt.Client()
mqtt_client.on_connect = on_connect
mqtt_client.on_message = on_message

# Connect to public broker (no credentials needed!)
try:
    mqtt_client.connect("mqtt.eclipse.org", 1883, 60)
    mqtt_client.loop_start()
    print("MQTT client started")
except Exception as e:
    print(f"MQTT connection failed: {e}")

@router.get("/status")
async def get_waste_status():
    """
    Get real-time waste bin status from MQTT IoT sensors
    """
    
    from models import BinStatus
    
    bins = []
    for zone, data in bin_data.items():
        fill_pct = data.get("fill_pct", 50)
        
        bins.append({
            'zone': zone,
            'current_fill_pct': fill_pct,
            'hours_to_full': data.get("hours_to_full", 12),
            'needs_collection': fill_pct > 80,
            'last_emptied': data.get("last_updated"),
            'collection_priority': 'urgent' if fill_pct > 90 else 'high' if fill_pct > 80 else 'medium'
        })
    
    return bins
```

---

## 5. 🍱 Food Database Integration

```python
@router.get("/surplus")
async def get_surplus_food():
    """
    Get surplus food from partner restaurants/stores
    Replace this with your actual data source:
    - Google Sheets API
    - POS system integration
    - Custom database
    """
    
    # Option A: Google Sheets
    # GOOGLE_SHEETS_ID = os.getenv("GOOGLE_SHEETS_ID")
    # GOOGLE_SHEETS_API_KEY = os.getenv("GOOGLE_SHEETS_API_KEY")
    
    # Option B: Your custom API
    # response = requests.get("https://your-food-api.com/surplus")
    # return response.json()
    
    # Fallback: Mock data
    return get_mock_surplus()

def get_mock_surplus():
    return [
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
        # ... more mock data
    ]
```

---

## 🚀 Quick Activation Steps

### Step 1: Get API Keys
1. OpenWeather: https://openweathermap.org/api
2. Google Maps: https://console.cloud.google.com/
3. NREL: https://developer.nrel.gov/

### Step 2: Create `backend/.env`
```env
OPENWEATHER_API_KEY=your_openweather_key
GOOGLE_MAPS_API_KEY=your_google_maps_key
NREL_API_KEY=your_nrel_key
```

### Step 3: Update `main.py`
```python
from dotenv import load_dotenv
load_dotenv()
```

### Step 4: Install Dependencies
```bash
pip install googlemaps requests python-dotenv paho-mqtt
```

### Step 5: Restart Backend
```bash
python main.py
```

### Step 6: Test
- Open: http://localhost:8000/docs
- Try `/energy/forecast` endpoint
- You should see real weather-based data!

---

## ✅ Integration Checklist

- [ ] Got OpenWeather API key
- [ ] Got Google Maps API key (optional but recommended)
- [ ] Got NREL API key
- [ ] Created `.env` file with keys
- [ ] Added `load_dotenv()` to main.py
- [ ] Installed required packages
- [ ] Restarted backend
- [ ] Tested endpoints in Swagger UI
- [ ] Verified frontend shows real data

---

**Now you have REAL data flowing into SURO!** 🎉

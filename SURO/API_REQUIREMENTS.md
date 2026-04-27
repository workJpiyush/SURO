# SURO API Requirements
## Smart Urban Resource Optimizer - Real Data Integration Guide

---

## 📋 Current Status

| Module | Data Source | Status |
|--------|-------------|--------|
| Dashboard | Mock data | ✅ Ready for real API |
| Transport | Mock routes | 🔴 NEEDS Google Maps API |
| Food | Mock surplus | 🟡 Needs partner database |
| Waste | Mock bins | 🔴 NEEDS IoT/MQTT API |
| Energy | Mock forecast | 🔴 NEEDS NREL/OpenWeather API |

---

## 🎯 APIs REQUIRED FOR PRODUCTION

### **PRIMARY APIs (Choose at least 2 for hackathon)**

#### **1. OpenWeather API (ENERGY MODULE)**
**Priority:** ⭐⭐⭐ (Easiest to integrate, free tier generous)
**Purpose:** Weather-based energy demand forecasting

**Get API Key:**
1. Visit: https://openweathermap.org/api
2. Sign up for free account
3. Navigate to "API Keys" tab
4. Copy your default key (or create new one)
5. **Free Tier:** 1,000,000 calls/month

**What Data to Use:**
- Current temperature → predict heating/cooling load
- 5-day forecast → predict daily energy demand
- Cloud cover percentage → predict solar generation
- Wind speed → predict wind energy output

**Integration File:** `backend/routes/energy.py`

```python
# Replace the forecast endpoint with:
import requests

@router.get("/forecast")
async def get_energy_forecast():
    api_key = "YOUR_OPENWEATHER_API_KEY"
    
    # Get weather forecast for your city
    response = requests.get(
        f"https://api.openweathermap.org/data/2.5/forecast",
        params={
            'q': 'New York',  # Your city
            'appid': api_key,
            'units': 'metric'
        }
    )
    
    weather = response.json()
    
    # Transform weather data into energy demand
    forecast = []
    for item in weather['list'][:8]:  # Next 24 hours
        temp = item['main']['temp']
        clouds = item['clouds']['all']
        
        # Simple demand model based on temperature
        # Lower temp = more heating demand
        # Higher temp = more cooling demand
        base_demand = 800  # MW
        temp_factor = abs(temp - 20) * 15  # Deviation from 20°C
        cloud_factor = (clouds / 100) * 50  # Less solar when cloudy
        
        forecast.append({
            'hour': item['dt_txt'],
            'predicted_demand_mwh': base_demand + temp_factor,
            'forecast_load': 'high' if temp_factor > 100 else 'medium',
            'renewable_percentage': 50 - cloud_factor
        })
    
    return forecast
```

---

#### **2. Google Maps API (TRANSPORT MODULE)**
**Priority:** ⭐⭐⭐ (Most impressive, real-time traffic)
**Purpose:** Live traffic data and route optimization

**Get API Key:**
1. Visit: https://console.cloud.google.com/
2. Click "Select Project" → "New Project"
3. Name it "SURO" and create
4. Go to "APIs & Services" → "Library"
5. Enable these APIs:
   - Maps JavaScript API
   - Routes API
   - Distance Matrix API
6. Go to "APIs & Services" → "Credentials"
7. Click "Create Credentials" → "API Key"
8. Copy the key
9. **Free Tier:** $300/month credit (generous for hackathon)

**What Data to Use:**
- Real-time traffic speed by road segment
- Optimized routes with waypoints
- Estimated arrival times
- Traffic flow patterns

**Integration File:** `backend/routes/transport.py`

```python
# Install: pip install googlemaps
import googlemaps
from datetime import datetime

@router.get("/live-traffic")
async def get_live_traffic():
    api_key = "YOUR_GOOGLE_MAPS_API_KEY"
    gmaps = googlemaps.Client(key=api_key)
    
    # Define key routes in your city
    routes = [
        {"origin": "Downtown", "destination": "Industrial Park"},
        {"origin": "Airport", "destination": "Central Station"},
        {"origin": "Shopping District", "destination": "Residential Zone"},
    ]
    
    traffic_data = []
    for route in routes:
        # Get traffic data
        directions = gmaps.directions(
            origin=route["origin"],
            destination=route["destination"],
            departure_time=datetime.now(),
            traffic_model='best_guess'
        )
        
        if directions:
            leg = directions[0]['legs'][0]
            traffic_data.append({
                'road_id': f"{route['origin']}-{route['destination']}",
                'road_name': f"{route['origin']} → {route['destination']}",
                'congestion_level': 'high' if leg['duration_in_traffic']['value'] > leg['duration']['value'] * 1.5 else 'medium',
                'avg_speed_kmh': leg['distance']['value'] / leg['duration']['value'] * 3.6,
                'vehicles_count': estimate_vehicle_count(leg['distance']['value'])
            })
    
    return traffic_data
```

---

#### **3. NREL Solar API (ENERGY MODULE)**
**Priority:** ⭐⭐ (100% free, great for sustainability story)
**Purpose:** Solar power generation forecasting

**Get API Key:**
1. Visit: https://developer.nrel.gov/
2. Sign up for free account
3. Verify email
4. Go to "My API Keys"
5. Copy your default key
6. **Cost:** 100% FREE (no tier limits)

**What Data to Use:**
- Solar irradiance by hour
- Panel efficiency calculations
- Cloud impact on generation
- Historical solar production

**Integration File:** `backend/routes/energy.py`

```python
@router.get("/hourly-trend")
async def get_hourly_trend():
    api_key = "YOUR_NREL_API_KEY"
    
    response = requests.get(
        "https://developer.nrel.gov/api/pvwatts/v6.json",
        params={
            'api_key': api_key,
            'lat': 40.7128,  # Your latitude
            'lon': -74.0060,  # Your longitude
            'system_capacity': 10,  # kW
            'module_type': 0,
            'losses': 14,
            'array_type': 1,
            'tilt': 25,
            'azimuth': 180
        }
    )
    
    data = response.json()
    hourly_output = data['outputs']['ac_monthly']
    
    # Convert to hourly trend format
    trends = []
    for i, mw in enumerate(hourly_output[:24]):
        trends.append({
            'hour': f"{i:02d}:00",
            'demand_mwh': 800 + mw * 100,
            'renewable_mwh': mw * 100,
            'grid_load': 'high' if mw > 0.5 else 'low'
        })
    
    return trends
```

---

### **SECONDARY APIs (For Extra Points)**

#### **4. MQTT/IoT for Waste Bins**
**Priority:** ⭐⭐⭐ (Most impressive - real-time IoT data)
**Purpose:** Real-time trash bin fill level monitoring

**Option A: Adafruit IO (Easiest)**
1. Sign up: https://io.adafruit.com/ (free tier)
2. Create feeds: `bin-zone-1`, `bin-zone-2`, etc.
3. Get your Username and Active Key from settings
4. Use ESP32/Arduino with ultrasonic sensor to publish data

**Integration:**
```python
# routes/waste.py
import adafruit_io

@router.get("/status")
async def get_waste_status():
    username = "your_username"
    key = "your_active_key"
    io = adafruit_io.Client(username, key)
    
    zones = ["Downtown", "Residential", "Shopping", "Industrial", "Park"]
    bins = []
    
    for zone in zones:
        # Get latest value from Adafruit IO feed
        feed_name = f"bin-{zone.lower().replace(' ', '-')}"
        try:
            data = io.get_feed(feed_name)
            fill_pct = float(data['last_value'])
        except:
            fill_pct = 65  # Default/mock
        
        bins.append({
            'zone': zone,
            'current_fill_pct': fill_pct,
            'hours_to_full': calculate_hours(fill_pct),
            'needs_collection': fill_pct > 80,
            'collection_priority': 'urgent' if fill_pct > 90 else 'high' if fill_pct > 80 else 'medium'
        })
    
    return bins
```

**Option B: Custom MQTT Broker**
```python
import paho.mqtt.client as mqtt
import json

bin_data = {}

def on_message(client, userdata, msg):
    payload = json.loads(msg.payload)
    zone = msg.topic.split('/')[-2]
    bin_data[zone] = payload

client = mqtt.Client()
client.on_message = on_message
client.connect("mqtt.eclipse.org", 1883)
client.subscribe("suro/bins/+/fill_level")
client.loop_start()

@router.get("/status")
async def get_waste_status():
    return bin_data
```

---

#### **5. Food Surplus (Partner Integration)**
**Priority:** ⭐⭐ (Requires partners)
**Purpose:** Connect surplus food sources with recipients

**Easiest Integration:**
- Create a simple Google Form
- Restaurants submit surplus data
- Data stored in Google Sheets
- Your backend fetches via Google Sheets API

```python
@router.get("/surplus")
async def get_surplus_food():
    # Read from Google Sheets (or your custom API)
    response = requests.get(
        "https://sheets.googleapis.com/v4/spreadsheets/YOUR_SHEET_ID/values/A1:D100",
        params={'key': 'YOUR_GOOGLE_API_KEY'}
    )
    
    data = response.json()['values']
    
    surplus = []
    for row in data[1:]:  # Skip header
        surplus.append({
            'id': row[0],
            'source': row[1],
            'food_type': row[2],
            'quantity_kg': float(row[3]),
            'status': 'Pending',
            'pickup_location': row[4],
            'delivery_location': row[5]
        })
    
    return surplus
```

---

## 🔑 API Keys Summary

| API | Sign Up URL | Free Tier | Setup Time |
|-----|-------------|-----------|------------|
| **OpenWeather** | https://openweathermap.org/api | 1M calls/mo | 5 min |
| **Google Maps** | https://console.cloud.google.com/ | $300/mo credit | 15 min |
| **NREL** | https://developer.nrel.gov/ | 100% Free | 10 min |
| **Adafruit IO** | https://io.adafruit.com/ | 30 feeds free | 20 min |
| **Google Sheets** | https://console.cloud.google.com/ | 100 reads/mo | 10 min |

---

## 📁 Files to Modify

| File | Change Required |
|------|-----------------|
| `backend/routes/energy.py` | Add API keys, replace mock data |
| `backend/routes/transport.py` | Add Google Maps client |
| `backend/routes/waste.py` | Add MQTT/Adafruit IO integration |
| `backend/routes/food.py` | Connect to data source |
| `backend/.env` | Add all API keys |

---

## 🚀 Minimum API Setup (For Hackathon Win)

**Integrate these 2 APIs for maximum impact:**

### **1. OpenWeather (Energy) - 15 min setup**
- Sign up, get API key
- Paste into `routes/energy.py`
- Real weather-based demand forecasting

### **2. Google Maps (Transport) - 20 min setup**
- Sign up, enable APIs, get key
- Paste into `routes/transport.py`
- Real traffic data + route optimization

**This gives you REAL data in 2 modules in under 1 hour!**

---

## ✅ Verification Commands

### **Test Backend After API Integration:**

```powershell
# Health check
Invoke-WebRequest -Uri "http://localhost:8000/health" -UseBasicParsing

# Dashboard with real data
Invoke-WebRequest -Uri "http://localhost:8000/dashboard/summary" -UseBasicParsing

# Transport with real traffic
Invoke-WebRequest -Uri "http://localhost:8000/transport/live-traffic" -UseBasicParsing

# Energy with real weather
Invoke-WebRequest -Uri "http://localhost:8000/energy/forecast" -UseBasicParsing
```

---

## 🎯 Success Criteria

Your project works with REAL data when:

1. ✅ Energy module shows weather-influenced demand
2. ✅ Transport shows actual traffic conditions
3. ✅ Dashboard auto-updates every 10 seconds
4. ✅ No "Loading..." stuck on screen
5. ✅ All 5 modules show different data

---

**Get your API keys, integrate them, and show REAL data at the hackathon! 🚀**

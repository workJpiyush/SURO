# SURO API Integration Guide
## Smart Urban Resource Optimizer - Complete Setup & Integration Instructions

---

## 🚀 Quick Start

### 1. Start the Backend Server

```powershell
# Navigate to backend folder
cd C:\Users\wrkpi\Downloads\SURO\SURO\suro\backend

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Run the server
uvicorn main:app --reload
```

The API will be available at: `http://localhost:8000`

**Documentation:**
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### 2. Start the Frontend

```powershell
# In a new terminal, navigate to frontend folder
cd C:\Users\wrkpi\Downloads\SURO\SURO\suro\frontend

# Start development server
npm run dev
```

Frontend will be at: `http://localhost:5173/`

---

## 📊 API Endpoints Overview

### Base URL: `http://localhost:8000`

#### Health Check
```
GET /health
GET /
```

#### Dashboard
```
GET /dashboard/summary
```
Returns overall metrics from all modules.

#### Transport Optimization
```
GET /transport/optimize?origin=Central Hub&stops=5
GET /transport/live-traffic
```

#### Food Redistribution
```
GET /food/surplus
GET /food/stats
```

#### Waste Management
```
GET /waste/status
```

#### Energy Management
```
GET /energy/forecast
GET /energy/hourly-trend
```

---

## 🔌 API Integration Strategy for Hackathon Win

### Real-Time Data Architecture

Your system needs **real-time data** to be impressive. Here's the recommended approach:

#### Option A: Hybrid Real-Time System (RECOMMENDED)
```
┌─────────────────────────────────────────────────────┐
│         Real-Time Data Sources                      │
├─────────────────────────────────────────────────────┤
│  • IoT Sensors (MQTT)          → MQTT Broker       │
│  • External APIs (REST)         → API Aggregator   │
│  • Database (Polling)           → Sync Service     │
│  • Webhooks (Incoming)          → Event Handler    │
└────────────────┬────────────────────────────────────┘
                 │
                 ▼
         ┌──────────────┐
         │  FastAPI App │
         └──────┬───────┘
                │
                ▼
    ┌────────────────────────┐
    │  WebSocket Broadcast   │
    │  (Real-time to Frontend)
    └────────────────────────┘
                │
                ▼
         ┌──────────────┐
         │  React UI    │
         │  Auto-update │
         └──────────────┘
```

#### Step-by-Step Implementation:

### 1️⃣ **TRANSPORT DATA** (Live Traffic & Route Optimization)

**Recommended APIs:**

**Option 1: Google Maps APIs (Best for Hackathon)**
```python
# Install: pip install googlemaps

import googlemaps

gmaps = googlemaps.Client(key='YOUR_API_KEY')

# Get traffic data
now = datetime.now()
direction_result = gmaps.directions(
    origin="Central Hub",
    destination="Zone A",
    departure_time=now,
    traffic_model='best_guess'
)

# Extract traffic info
traffic_speed = direction_result[0]['legs'][0]['duration_in_traffic']['value']
```

**Get Free API Key:**
- Go to: https://console.cloud.google.com/
- Create project
- Enable: Maps API, Routes API, Distance Matrix API
- Create credentials (API key)
- Free tier: $300/month credit

**Option 2: OSRM (Open Source, No API Key)**
```python
import requests

# Get route optimization
response = requests.get(
    'http://router.project-osrm.org/route/v1/driving/coordinates',
    params={
        'coordinates': [[13.388860,52.516667], [13.397634,52.529432]]
    }
)
```

**Option 3: Real-Time GPS Data from Vehicles**
```python
# If you have fleet management system
# Example: integration with telematics provider
# Samsara, Verizon, Geotab APIs

# Subscribe to vehicle location updates
location_stream = fleet_api.get_vehicle_stream()
for vehicle_update in location_stream:
    save_to_database(vehicle_update)
```

---

### 2️⃣ **FOOD REDISTRIBUTION DATA** (Surplus Food Tracking)

**Recommended Integrations:**

**Option 1: Food Waste Platforms**
```python
# OLIO API Integration
import requests

headers = {'Authorization': f'Bearer {OLIO_API_KEY}'}

# Get available food
response = requests.get(
    'https://api.olio.today/food-items',
    headers=headers,
    params={'location': 'city_center', 'radius_km': 5}
)

surplus_food = response.json()['items']
```

**Option 2: Restaurant POS System Integration**
```python
# Example: Toast POS API
# Your local restaurants/cafes using Toast

import requests

# Fetch inventory that's near expiry
headers = {'Authorization': f'Bearer {TOAST_API_TOKEN}'}

response = requests.get(
    'https://api.toasttab.com/v1/inventory',
    headers=headers
)

# Filter items expiring within 24 hours
expiring_items = [
    item for item in response.json()
    if item['expiry_date'] < datetime.now() + timedelta(days=1)
]
```

**Option 3: Custom Database Connection**
```python
# Direct database of surplus sources
from sqlalchemy import create_engine

engine = create_engine('postgresql://user:pass@localhost/surplus_db')

# Query available food
surplus = engine.execute('''
    SELECT * FROM surplus_food
    WHERE pickup_time BETWEEN NOW() AND NOW() + INTERVAL '2 hours'
    AND status = 'available'
''')
```

**Option 4: Mobile App for NGOs**
- Build a simple Telegram/WhatsApp bot or mobile app
- NGOs/charities enter surplus food in real-time
- Push to your database via webhook

---

### 3️⃣ **WASTE MANAGEMENT DATA** (IoT Sensors)

**Recommended Setup:**

**Option 1: IoT Sensors with MQTT (Most Real-Time)**
```python
# Install: pip install paho-mqtt

import paho.mqtt.client as mqtt
import json

def on_message(client, userdata, msg):
    # Sensor data comes in real-time
    sensor_data = json.loads(msg.payload)
    
    # Save to database
    save_bin_status(
        zone=sensor_data['zone'],
        fill_percentage=sensor_data['fill_pct'],
        timestamp=sensor_data['timestamp']
    )
    
    # Alert if critical
    if sensor_data['fill_pct'] > 80:
        send_collection_alert(sensor_data['zone'])

client = mqtt.Client()
client.on_message = on_message
client.connect("mqtt.mosquitto.org", 1883)
client.subscribe("waste/bins/+/status")
client.loop_forever()
```

**Option 2: Use Arduino/Raspberry Pi with Sensors**
```
Ultrasonic Sensor → Arduino/RPi → MQTT Broker → Your Server
```

**Option 3: Simulate Real-Time Data (For Hackathon)**
```python
import asyncio
import random
from datetime import datetime

async def generate_realtime_waste_data():
    """Simulate real-time sensor data changing"""
    
    while True:
        zones = ["Downtown Core", "Residential Zone A", "Shopping District"]
        
        for zone in zones:
            fill_level = random.randint(40, 95)
            
            # Store in database
            update_bin_status(
                zone=zone,
                fill_pct=fill_level,
                timestamp=datetime.now()
            )
        
        await asyncio.sleep(5)  # Update every 5 seconds
```

---

### 4️⃣ **ENERGY MANAGEMENT DATA** (Grid & Renewable)

**Recommended Integrations:**

**Option 1: Local Utility Company API**
```python
# Contact your local power utility for API access
# Most utilities provide:
# - Real-time grid load
# - Demand forecasts
# - Renewable percentage
# - Price signals

import requests

response = requests.get(
    'https://utility-api.example.com/grid-status',
    headers={'Authorization': f'Bearer {UTILITY_TOKEN}'}
)

grid_data = response.json()
```

**Option 2: NREL PVWatts API (Solar Forecasting)**
```python
import requests

# Free NREL API for solar power prediction
response = requests.get(
    'https://developer.nrel.gov/api/pvwatts/v6',
    params={
        'api_key': 'YOUR_NREL_KEY',
        'system_capacity': 5,  # kW
        'module_type': 'standard',
        'losses': 14,
        'array_type': 'VariableTilt',
        'tilt': 20,
        'azimuth': 180,
        'lat': 40.7128,  # NYC
        'lon': -74.0060
    }
)

solar_forecast = response.json()
```

**Option 3: OpenWeather Energy API**
```python
import requests

# Weather-based energy prediction
response = requests.get(
    'https://api.openweathermap.org/data/3.0/stations',
    params={
        'appid': 'YOUR_OPENWEATHER_KEY',
        'lat': 40.7128,
        'lon': -74.0060
    }
)

weather_data = response.json()
# Use weather to predict demand
```

**Option 4: National Grid API (if UK)**
```python
# UK National Grid Real-time API
# https://api.nationalgrideso.com/

import requests

response = requests.get(
    'https://api.nationalgrideso.com/api/3/demand/real_time_demand',
)

grid_status = response.json()
```

**Option 5: ML-Based Forecasting (Advanced)**
```python
# Train your own forecasting model
from sklearn.ensemble import RandomForestRegressor
import pandas as pd

# Historical data
df = pd.read_csv('historical_demand.csv')

model = RandomForestRegressor()
model.fit(
    df[['hour', 'temperature', 'day_of_week']],
    df['demand_mwh']
)

# Predict next 24 hours
forecast = model.predict(next_24_hours_features)
```

---

## 📡 Real-Time Updates: WebSocket Implementation (Advanced)

To make your hackathon project really stand out, add WebSocket support:

```python
# Add to main.py
from fastapi import WebSocket
from fastapi.responses import HTMLResponse
import json
import asyncio

# Store active connections
class ConnectionManager:
    def __init__(self):
        self.active_connections = []
    
    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
    
    async def broadcast(self, data: dict):
        for connection in self.active_connections:
            await connection.send_json(data)

manager = ConnectionManager()

@app.websocket("/ws/live")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Send real-time data every second
            live_data = {
                "waste_status": get_current_bin_fills(),
                "energy_demand": get_current_grid_load(),
                "active_routes": count_active_routes(),
                "timestamp": datetime.now().isoformat()
            }
            await manager.broadcast(live_data)
            await asyncio.sleep(1)
    except Exception:
        manager.active_connections.remove(websocket)
```

Frontend React component to consume WebSocket:
```javascript
// In React component
useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws/live');
    
    ws.onmessage = (event) => {
        const liveData = JSON.parse(event.data);
        setWasteStatus(liveData.waste_status);
        setEnergyDemand(liveData.energy_demand);
    };
}, []);
```

---

## 🏗️ Database Setup (Optional but Recommended)

```python
# Install: pip install sqlalchemy psycopg2

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# PostgreSQL (recommended for production)
DATABASE_URL = "postgresql://user:password@localhost/suro_db"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)

# Use in routes
def get_historical_data():
    db = SessionLocal()
    try:
        results = db.query(WasteBin).filter(
            WasteBin.timestamp > datetime.now() - timedelta(hours=24)
        ).all()
        return results
    finally:
        db.close()
```

---

## 🎯 How to Integrate Your Own APIs (Step-by-Step)

### Step 1: Identify Data Sources
- Which systems already have your city's data?
- Local government, utilities, NGOs, businesses?

### Step 2: Get API Credentials
```
1. Contact data provider
2. Get API key / credentials
3. Review API documentation
4. Check rate limits
```

### Step 3: Modify the Routes

Example: Replace mock waste data with real API:

```python
# In routes/waste.py

@router.get("/status", response_model=List[BinStatus])
async def get_waste_status():
    """Get real bins from IoT system"""
    
    # Call your IoT API
    response = requests.get(
        "https://your-iot-provider.com/bins",
        headers={"Authorization": f"Bearer {YOUR_TOKEN}"}
    )
    
    real_bins = response.json()
    
    # Convert to BinStatus model
    return [
        BinStatus(
            zone=bin['location'],
            current_fill_pct=bin['fill_level'],
            hours_to_full=bin['hours_until_full'],
            needs_collection=bin['fill_level'] > 80,
            collection_priority="high" if bin['fill_level'] > 80 else "low"
        )
        for bin in real_bins
    ]
```

### Step 4: Add Error Handling
```python
from fastapi import HTTPException

@router.get("/status")
async def get_waste_status():
    try:
        response = requests.get(
            external_api_url,
            timeout=10
        )
        response.raise_for_status()
        return process_data(response.json())
    
    except requests.RequestException as e:
        # Fallback to cached data
        return get_cached_data()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
```

---

## 🎁 Winning Features for Hackathon

### 1. Real-Time Dashboard
✅ WebSocket live updates
✅ Auto-refresh every 1-5 seconds
✅ Visual alerts for critical issues

### 2. Multi-Module Integration
✅ Transport: Live traffic + optimization
✅ Food: Redistribution network
✅ Waste: Smart collection alerts
✅ Energy: Grid management

### 3. Environmental Impact Metrics
✅ CO2 reduction tracking
✅ Food waste prevention
✅ Efficiency improvements
✅ Sustainability score

### 4. Mobile Responsive UI
✅ Works on phone/tablet
✅ Touch-friendly controls
✅ Fast performance

### 5. Data-Driven Insights
✅ Charts and analytics
✅ Trend analysis
✅ Predictive alerts

### 6. Scalable Architecture
✅ Microservices-ready
✅ Database-backed
✅ Caching layer
✅ Error handling

---

## 🚨 Testing Your Integration

```python
# test_api.py
import requests
import json

BASE_URL = "http://localhost:8000"

def test_endpoints():
    """Test all endpoints"""
    
    endpoints = [
        "/health",
        "/dashboard/summary",
        "/transport/optimize",
        "/transport/live-traffic",
        "/food/surplus",
        "/food/stats",
        "/waste/status",
        "/energy/forecast",
        "/energy/hourly-trend"
    ]
    
    for endpoint in endpoints:
        response = requests.get(f"{BASE_URL}{endpoint}")
        print(f"{endpoint}: {response.status_code}")
        print(json.dumps(response.json(), indent=2))
        print("---")

if __name__ == "__main__":
    test_endpoints()
```

Run: `python test_api.py`

---

## 📝 Environment Variables (.env file)

Create `.env` file in backend folder:

```env
# API Keys
GOOGLE_MAPS_API_KEY=your_key
NREL_API_KEY=your_key
OPENWEATHER_API_KEY=your_key
OLIO_API_KEY=your_key

# Database
DATABASE_URL=postgresql://user:password@localhost/suro_db

# Server
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# External APIs
TRAFFIC_API_URL=https://...
WASTE_IOT_API_URL=https://...
```

---

## 🏆 Final Checklist for Hackathon Submission

- [ ] Backend running on localhost:8000
- [ ] Frontend running on localhost:5173
- [ ] All 5 modules displaying data
- [ ] Real-time updates working
- [ ] At least 1 real API integrated
- [ ] Dashboard showing sustainability metrics
- [ ] Responsive design on mobile
- [ ] Documentation complete
- [ ] No console errors
- [ ] Impressive demo ready

---

## 🤝 Quick Help

**Backend won't start?**
```powershell
# Try:
pip install -r requirements.txt
python main.py
```

**Frontend won't start?**
```bash
npm install
npm run dev
```

**Port already in use?**
```powershell
# Kill process on port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

---

Good luck at the hackathon! 🚀

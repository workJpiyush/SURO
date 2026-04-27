# 🔑 Complete API Setup Guide for SURO

## Getting All API Keys - Step by Step

---

## 1. 🌤️ OpenWeather API (ENERGY MODULE)

### Step 1: Create Account
1. Go to: **https://openweathermap.org/api**
2. Click **"Sign In"** → **"Create Account"**
3. Fill in your details:
   - Email address (use a real one - you'll verify it)
   - Password (min 8 characters)
   - Username
4. Click **"Create Account"**
5. **Check your email** and click the verification link

### Step 2: Get Your API Key
1. After logging in, go to: **https://home.openweathermap.org/api_keys**
2. You'll see your **default API key** already created
3. Copy the key (looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)
4. **Save this key** - you'll use it in `backend/routes/energy.py`

### Step 3: Verify It Works
```powershell
Invoke-WebRequest -Uri "https://api.openweathermap.org/data/2.5/weather?q=New%20York&appid=YOUR_KEY" -UseBasicParsing
```
(Replace `YOUR_KEY` with your actual key)

### Step 4: Integrate
```python
# In backend/routes/energy.py
# Add at the top:
import requests

# Replace the API key section:
OPENWEATHER_API_KEY = "YOUR_ACTUAL_KEY"
```

**Free Tier:** 1,000,000 calls/month ✅ (Plenty for hackathon!)

---

## 2. 🗺️ Google Maps API (TRANSPORT MODULE)

### Step 1: Create Google Cloud Project
1. Go to: **https://console.cloud.google.com/**
2. Click **"Select a project"** dropdown at top
3. Click **"New Project"**
4. Project name: `SURO-Hackathon`
5. Click **"Create"**
6. Wait for project to create (a few seconds)

### Step 2: Enable Required APIs
1. In the left sidebar, click **"APIs & Services"** → **"Library"**
2. Search for and enable these APIs (one at a time):

**API 1: Maps JavaScript API**
- Search: `Maps JavaScript API`
- Click on it → Click **"Enable"**

**API 2: Routes API**
- Search: `Routes API`
- Click on it → Click **"Enable"**

**API 3: Distance Matrix API**
- Search: `Distance Matrix API`
- Click on it → Click **"Enable"**

### Step 3: Create API Credentials
1. In left sidebar, click **"APIs & Services"** → **"Credentials"**
2. Click **"+ Create Credentials"** → **"API key"**
3. Your API key will be created (a long string)
4. Copy it and **restrict it** (click "Restrict key"):
   - Under "API restrictions", select the 3 APIs you just enabled
5. Click **"Save"**

### Step 4: Verify It Works
```powershell
# Test the key
Invoke-WebRequest -Uri "https://maps.googleapis.com/maps/api/distancematrix/json?origins=New%20York&destinations=Boston&key=YOUR_KEY" -UseBasicParsing
```

**Free Tier:** $300/month credit ✅ (More than enough for hackathon demo)

---

## 3. ☀️ NREL Solar API (ENERGY MODULE)

### Step 1: Create Account
1. Go to: **https://developer.nrel.gov/**
2. Click **"Sign Up"**
3. Fill in:
   - Email address
   - Password
   - First name
   - Last name
   - Organization (can be "Personal" or "Hackathon")
4. Click **"Create account"**
5. **Check your email** and click verification link

### Step 2: Get Your API Key
1. After logging in, go to: **https://developer.nrel.gov/profile/api-key**
2. Your default API key is already shown
3. Copy it (looks like: `QeFxDs23Rs5Yhj7Kl4Mn9Bh0Ch2Op6Kl0WsDeF3Gh`)
4. **Save this key**

### Step 3: Verify It Works
```powershell
# Test PVWatts API
Invoke-WebRequest -Uri "https://developer.nrel.gov/api/pvwatts/v6.json?api_key=YOUR_KEY&lat=40.7&lon=-74&system_capacity=4&module_type=0&losses=14" -UseBasicParsing
```

**Cost:** 100% FREE ✅ (No rate limits for basic usage)

---

## 4. 📡 Adafruit IO (IoT WASTE SENSORS)

### Step 1: Create Account
1. Go to: **https://io.adafruit.com/**
2. Click **"Get Started for Free"**
3. Fill in:
   - Username (this will be your login)
   - Email
   - Password
4. Click **"Create account"**
5. **Check email** and verify

### Step 2: Get Your Credentials
1. After logging in, click **"My Account"** (top right)
2. Scroll to **"Adafruit IO API Key"** section
3. Copy:
   - **Username** (shown at top of page)
   - **Active Key** (click "View" to see it)
4. **Save both** - you'll need them

### Step 3: Create Feeds for Your Bins
1. Click **"Feeds"** in top menu
2. Click **"+ New Feed"**
3. Create these feeds (one for each zone):
   - `bin-downtown`
   - `bin-residential`
   - `bin-shopping`
   - `bin-industrial`
   - `bin-park`
4. For each feed, leave the description empty and click **"Create"**

### Step 4: Install MQTT Library
```bash
pip install adafruit-io
```

**Free Tier:** 30 feeds, 5 topics, 60 days of data retention ✅

---

## 5. 🔌 MQTT Broker (Alternative IoT)

### No Account Needed! (Uses Public Broker)

This is a free alternative to Adafruit IO for IoT sensors.

**Public MQTT Broker:** `mqtt.eclipse.org` port `1883`

**Python Code to Subscribe:**
```python
pip install paho-mqtt

# In backend/routes/waste.py
import paho.mqtt.client as mqtt
import json

bin_data = {}

def on_connect(client, userdata, flags, rc):
    print(f"Connected with result code {rc}")
    client.subscribe("suro/bins/+/fill_level")

def on_message(client, userdata, msg):
    payload = json.loads(msg.payload)
    zone = msg.topic.split('/')[-2]
    bin_data[zone] = payload
    print(f"Received: {zone} -> {payload}")

client = mqtt.Client()
client.on_connect = on_connect
client.on_message = on_message
client.connect("mqtt.eclipse.org", 1883, 60)
client.loop_start()
```

**No setup required!** Just use the public broker. ✅

---

## 6. 🍱 Google Sheets API (FOOD MODULE) - Optional

### Step 1: Create Google Cloud Project
1. Go to: **https://console.cloud.google.com/**
2. Create new project (if not already done for Google Maps)

### Step 2: Enable Google Sheets API
1. Go to **"APIs & Services"** → **"Library"**
2. Search: **"Google Sheets API"**
3. Click it → Click **"Enable"**

### Step 3: Create Credentials
1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"+ Create Credentials"** → **"API key"**
3. Copy the key

### Step 4: Get Sheet Data
1. Create a Google Sheet
2. Share it with: `anyone with link can view`
3. Get the Sheet ID from the URL:
   - URL: `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit`
   - Copy the long ID part

**Free Tier:** 100 reads/month, 100 writes/month ✅

---

## 📝 Quick Summary Table

| API | Website | Account Type | Key Location | Free Tier |
|-----|---------|--------------|--------------|-----------|
| **OpenWeather** | openweathermap.org | Email signup | home.openweathermap.org/api_keys | 1M calls/mo |
| **Google Maps** | console.cloud.google.com | Google account | APIs & Services → Credentials | $300/mo credit |
| **NREL** | developer.nrel.gov | Email signup | developer.nrel.gov/profile/api-key | 100% Free |
| **Adafruit IO** | io.adafruit.com | Email signup | My Account → API Key | 30 feeds |
| **MQTT** | mqtt.eclipse.org | None! | Public broker | Free |

---

## 🔐 Storing Your API Keys

### Create `.env` file in backend folder:

```env
# Environment Variables for SURO Backend
# Copy this file and fill in your actual API keys

# OpenWeather API (Energy module)
OPENWEATHER_API_KEY=abc123def456ghi789jkl012mno345

# Google Maps API (Transport module)
GOOGLE_MAPS_API_KEY=AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz123456

# NREL API (Solar/Energy module)
NREL_API_KEY=QeFxDs23Rs5Yhj7Kl4Mn9Bh0Ch2Op6Kl0WsDeF3Gh

# Adafruit IO (IoT Waste sensors)
ADAFRUIT_USERNAME=your_username
ADAFRUIT_IO_KEY=your_active_key_1234567890abcdef

# Google Sheets API (Food module - optional)
GOOGLE_SHEETS_API_KEY=AIzaSy1234567890abcdefghijklmnopqrstu
GOOGLE_SHEETS_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OrnV98tT8
```

### Load in main.py:

```python
# At the top of main.py
from dotenv import load_dotenv
import os

load_dotenv()  # Load all environment variables

# Then use in routes:
# OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY")
```

---

## ✅ Verification Checklist

After getting each API, verify with these commands:

### OpenWeather:
```powershell
Invoke-WebRequest -Uri "https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_KEY" -UseBasicParsing | Select-Object -ExpandProperty Content
```

### Google Maps:
```powershell
Invoke-WebRequest -Uri "https://maps.googleapis.com/maps/api/distancematrix/json?origins=London&destinations=Paris&key=YOUR_KEY" -UseBasicParsing | Select-Object -ExpandProperty Content
```

### NREL:
```powershell
Invoke-WebRequest -Uri "https://developer.nrel.gov/api/pvwatts/v6.json?api_key=YOUR_KEY&lat=40.7&lon=-74&system_capacity=4" -UseBasicParsing | Select-Object -ExpandProperty Content
```

---

## 🎯 Minimum Setup for Hackathon Win

**Get these 2 first (in under 30 minutes):**

### 1. OpenWeather (10 minutes)
1. Go to openweathermap.org/api
2. Create account
3. Copy API key
4. Add to energy.py

### 2. NREL (10 minutes)  
1. Go to developer.nrel.gov
2. Create account
3. Copy API key
4. Add to energy.py

**That's REAL weather-based energy data in 20 minutes!**

---

## 🚀 Next Steps After Getting Keys

1. **Add keys to `.env` file**
2. **Update route files** with real API calls
3. **Test each endpoint** with Swagger UI (http://localhost:8000/docs)
4. **Refresh frontend** to see real data
5. **Deploy** when ready

---

**Start with OpenWeather - it's the easiest and has agenerous free tier!** 🌤️

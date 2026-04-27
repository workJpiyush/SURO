# SURO - Smart Urban Resource Optimizer
## 🔧 Setup & Deployment Guide

---

## 🚀 Quick Setup (5 Minutes)

### **Step 1: Backend Setup**

```powershell
cd C:\Users\wrkpi\Downloads\SURO\SURO\suro\backend
python -m pip install -r requirements.txt
python main.py
```

**Backend runs at:** `http://localhost:8000`

### **Step 2: Frontend Setup**

```powershell
cd C:\Users\wrkpi\Downloads\SURO\SURO\suro\frontend
npm install
npm run dev
```

**Frontend runs at:** `http://localhost:5173`

### **Step 3: Open Browser**

Go to: **http://localhost:5173**

---

## 📡 Real APIs Needed (For Production)

### **Priority 1: These 3 APIs Will Make You Win**

| API | Free Tier | Time to Setup | What It Adds |
|-----|----------|---------------|--------------|
| **OpenWeather** | 1M calls/month | 10 min | Weather-based energy demand prediction |
| **Google Maps** | $300/month credit | 20 min | Real traffic data + route optimization |
| **NREL Solar** | 100% Free | 15 min | Solar power generation forecasts |

### **Priority 2: IoT Integration (Most Impressive)**

| Platform | Cost | What It Adds |
|----------|------|--------------|
| **Adafruit IO** | Free tier | Real-time waste bin sensors |
| **MQTT Broker** | Free (public) | Custom IoT sensor network |

---

## 🔑 API Keys Setup

### **1. OpenWeather API (Energy)**

**Get Key:** https://openweathermap.org/api

```bash
# In backend folder, create .env file:
OPENWEATHER_API_KEY=your_key_here
```

**Replace in `routes/energy.py`:**
```python
@router.get("/forecast")
async def get_energy_forecast():
    api_key = "YOUR_OPENWEATHER_KEY"  # Replace this
    # Use weather data to predict energy demand
```

---

### **2. Google Maps API (Transport)**

**Get Key:** https://console.cloud.google.com/

1. Create project → Enable Maps JavaScript API + Routes API
2. Create credentials → Copy API key
3. Add to .env: `GOOGLE_MAPS_API_KEY=your_key`

**Free Tier:** $300/month (plenty for hackathon)

**Replace in `routes/transport.py`:**
```python
import googlemaps

gmaps = googlemaps.Client(key='YOUR_API_KEY')

@router.get("/optimize")
async def get_optimized_route(origin: str = "Central Hub"):
    # Use Google Maps Directions API
    routes = gmaps.directions(
        origin=origin,
        destination="Final Stop",
        mode="driving",
        traffic_model='best_guess'
    )
```

---

### **3. NREL Solar API (Energy)**

**Get Key:** https://developer.nrel.gov/

**Replace in `routes/energy.py`:**
```python
@router.get("/forecast")
async def get_energy_forecast():
    api_key = "YOUR_NREL_KEY"
    # Use PVWatts API for solar predictions
```

---

### **4. IoT MQTT (Waste - Most Impressive)**

**Quick Setup with Adafruit IO:**

1. Sign up: https://io.adafruit.com/
2. Create "Feeds" for each waste bin
3. Get username and API key

**Python Code:**
```python
import adafruit_io
from adafruit_io.adafruit_io import IO_ADAFRUIT_IO

# Connect to Adafruit IO
aio = IO_ADAFRUIT_IO('username', 'your_key')

# Subscribe to bin fill levels
def callback(bin_data):
    zone = bin_data['zone']
    fill_pct = bin_data['fill']
    # Update in database
    update_bin_status(zone, fill_pct)

aio.subscribe('bin-fill-level', callback)
```

---

## 🌐 Deployment Instructions

### **Frontend - Deploy to Vercel (Easiest)**

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial SURO setup"
git remote add origin https://github.com/YOUR_USERNAME/SURO.git
git push -u main
```

2. **Deploy on Vercel:**
   - Go to: https://vercel.com
   - "Import Project" → Select your GitHub repo
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:**
     - `VITE_API_URL` = `https://your-backend-api.com`

3. **Done!** Your frontend is live at `https://your-project.vercel.app`

---

### **Backend - Deploy to Railway (Easiest)**

1. **Push to GitHub** (if not already done)

2. **Deploy on Railway:**
   - Go to: https://railway.app
   - "New Project" → "Deploy from GitHub"
   - Select your repo
   - **Start Command:** `python main.py`
   - **Environment Variables:**
     - `PORT` = `8000`

3. **Your API is live!** → `https://your-backend.railway.app`

---

### **Backend - Alternative: Render**

1. Go to: https://render.com
2. "New" → "Web Service"
3. Connect GitHub repo
4. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** (leave empty)
   - **Start Command:** `python main.py`
5. Deploy!

---

## 🔧 Configuration

### **Update Backend URL in Frontend**

File: `frontend/src/api.js`

```javascript
import axios from "axios";

// Use environment variable for production
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000"
});

export default api;
```

### **Environment Variables (.env)**

Create `backend/.env`:

```env
# API Keys
OPENWEATHER_API_KEY=your_openweather_key
GOOGLE_MAPS_API_KEY=your_google_maps_key
NREL_API_KEY=your_nrel_key

# Server
PORT=8000
DEBUG=true
ALLOWED_ORIGINS=https://your-frontend-url.com
```

---

## 🧪 Verify Setup

### **Test Backend API:**
```powershell
Invoke-WebRequest -Uri "http://localhost:8000/health" -Method Get -UseBasicParsing
```

Should return:
```json
{"status":"healthy","timestamp":"...","message":"SURO API is running"}
```

### **Test Frontend:**
1. Open browser: http://localhost:5173
2. Open Developer Tools (F12)
3. Check Console for errors
4. Check Network tab for API calls

### **Check API Documentation:**
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

---

## 📊 Expected Behavior When Working

| Component | Expected Output |
|-----------|-----------------|
| **Dashboard** | Shows 4 stat cards + alerts |
| **Transport** | Shows optimized route + traffic |
| **Food** | Shows surplus list + stats |
| **Waste** | Shows bin cards with fill levels |
| **Energy** | Shows chart with hourly data |

---

## 🐛 Troubleshooting

### **"Connection Refused" Errors**
- Make sure backend is running: `python main.py`
- Check backend port (default: 8000)

### **CORS Errors**
- Backend has CORS enabled for all origins
- If issues persist, check browser console

### **Frontend Shows "Loading..." Forever**
1. Open browser console (F12)
2. Check Network tab
3. If API calls are red/failed → Backend not running
4. If API calls succeed → Check React component errors

### **Port Already in Use**
```powershell
# Find process using port
netstat -ano | findstr :8000

# Kill it
taskkill /PID <PID> /F
```

---

## 🎯 Minimum Viable Product (MVP)

To have a working hackathon demo with real data:

### **Must Integrate (Choose 1-2):**
1. ✅ **OpenWeather** → Energy demand forecasting
2. ✅ **Google Maps** → Transport routes
3. ✅ **NREL Solar** → Solar predictions

### **Nice to Have:**
- IoT MQTT for waste bins
- Real-time WebSocket updates
- Database for historical data

---

## 📝 Submission Checklist

- [ ] Backend runs locally
- [ ] Frontend runs locally
- [ ] All endpoints return data
- [ ] At least 1 real API integrated
- [ ] Dashboard shows live data
- [ ] Mobile responsive
- [ ] Code pushed to GitHub
- [ ] Deployed to Vercel/Railway
- [ ] README updated with live URLs

---

## 🏆 Hackathon Tips

### **Presentation Demo**
1. Start both servers before presenting
2. Show live data updating
3. Click through all modules
4. Show API responses in browser console

### **Winning Pitch**
> "SURO optimizes city resources in real-time. We integrate live traffic from Google Maps, weather-based energy predictions from OpenWeather, and IoT waste sensors to reduce emissions and improve efficiency."

### **Code Structure to Highlight**
- Clean separation of concerns (routes/models)
- Real-time data polling (every 10 seconds)
- Sustainability metrics
- Mobile-first responsive design

---

**Good luck with your hackathon! 🚀**

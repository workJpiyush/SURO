# SURO - Smart Urban Resource Optimizer

## 🎯 Project Overview

**SURO** is a real-time smart city resource management platform that optimizes urban operations across five critical domains:
- 🚗 **Transport** - Route optimization and live traffic monitoring
- 🍱 **Food** - Surplus food redistribution to reduce waste
- 🗑️ **Waste** - Smart bin monitoring and collection optimization
- ⚡ **Energy** - Grid management and demand forecasting
- 📊 **Dashboard** - Unified real-time city metrics and sustainability scoring

---

## 🚀 Quick Start Guide

### **Local Development Setup**

#### **Prerequisites**
- Python 3.9+ (Backend)
- Node.js 18+ (Frontend)
- npm or yarn

#### **Step 1: Start the Backend**

```powershell
# Navigate to backend folder
cd C:\Users\wrkpi\Downloads\SURO\SURO\suro\backend

# Install Python dependencies
python -m pip install -r requirements.txt

# Start the API server
python main.py
```

**Backend runs at:** `http://localhost:8000`
**API Documentation:** `http://localhost:8000/docs`

#### **Step 2: Start the Frontend**

```powershell
# Open a NEW terminal
cd C:\Users\wrkpi\Downloads\SURO\SURO\suro\frontend

# Install Node dependencies
npm install

# Start development server
npm run dev
```

**Frontend runs at:** `http://localhost:5173` (or next available port)

#### **Step 3: Verify Everything Works**

1. Open: http://localhost:5173
2. You should see the SURO dashboard
3. Data should be loading (showing metrics from backend)
4. Navigate between modules: Transport, Food, Waste, Energy

---

## 📡 Required APIs for Real Data

The project currently uses **mock data**. To make it production-ready, integrate these free APIs:

### **1. 🌤️ OpenWeather API (Energy Forecasting)**

**Purpose:** Weather-based energy demand prediction

**Sign Up:**
1. Go to: https://openweathermap.org/api
2. Create free account
3. Get API key from "API Keys" tab

**What It Does:**
- Temperature forecasts → predict heating/cooling demand
- Cloud cover → predict solar panel output
- Wind speed → predict wind energy generation

**Integration:** Replace mock data in `routes/energy.py`

---

### **2. 🗺️ Google Maps API (Transport)**

**Purpose:** Real-time traffic data and route optimization

**Sign Up:**
1. Go to: https://console.cloud.google.com/
2. Create new project
3. Enable: Maps JavaScript API, Routes API, Distance Matrix API
4. Create credentials (API Key)
5. **Free tier:** $300/month credit (enough for hackathon)

**What It Does:**
- Real traffic congestion data
- Optimized delivery routes
- Estimated travel times
- CO2 emissions calculations

**Integration:** Replace mock data in `routes/transport.py`

---

### **3. ☀️ NREL PVWatts API (Solar Energy)**

**Purpose:** Solar power generation forecasting

**Sign Up:**
1. Go to: https://developer.nrel.gov/
2. Sign up for free
3. Get API key for PVWatts

**What It Does:**
- Predict solar panel output based on location
- Hourly energy generation forecasts
- Helps optimize battery storage

**Integration:** Replace mock data in `routes/energy.py`

---

### **4. 🗑️ IoT MQTT Sensors (Waste Management)**

**Purpose:** Real-time bin fill level monitoring

**Setup Options:**

**Option A: Adafruit IO (Easiest for Hackathon)**
1. Sign up: https://io.adafruit.com/
2. Create feed for each bin
3. Use ESP32/Arduino to publish sensor data

**Option B: Custom MQTT Broker**
```python
# Install paho-mqtt
pip install paho-mqtt

# Subscribe to bin sensors
import paho.mqtt.client as mqtt

def on_message(client, userdata, msg):
    data = json.loads(msg.payload)
    update_bin_status(data['zone'], data['fill_pct'])

client = mqtt.Client()
client.on_message = on_message
client.connect("mqtt.eclipse.org", 1883)
client.subscribe("suro/bins/+/status")
```

**What It Does:**
- Real-time fill level (0-100%)
- Alerts when bin is 80%+ full
- Predicts when bin will be full

---

### **5. 🍱 Food Surplus APIs**

**Purpose:** Connect to real surplus food sources

**Options:**

**Option A: Custom Database**
- Create a database of partner restaurants/stores
- They update surplus via your app or API
- You track redistribution

**Option B: Local Food Banks**
- Integrate with local food bank APIs
- Track donations and distribution

**Option C: Food Waste Platforms**
- Too Good To Go API (if available)
- OLIO community sharing

---

## 🔌 API Integration Status

| Module | Current Status | Real API Needed |
|--------|---------------|------------------|
| Dashboard | ✅ Mock data | Optional |
| Transport | ✅ Mock route | Google Maps / OSRM |
| Food | ✅ Mock surplus | POS system / Custom DB |
| Waste | ✅ Mock bins | IoT MQTT / Smart bins |
| Energy | ✅ Mock forecast | NREL / OpenWeather |

---

## 📁 Project Structure

```
SURO/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── models.py               # Data schemas
│   ├── routes/
│   │   ├── dashboard.py        # Dashboard endpoint
│   │   ├── transport.py       # Transport endpoints
│   │   ├── food.py            # Food redistribution
│   │   ├── waste.py           # Waste management
│   │   └── energy.py          # Energy forecasting
│   ├── requirements.txt        # Python dependencies
│   ├── API_INTEGRATION_GUIDE.md
│   ├── README.md
│   └── INTEGRATION_EXAMPLES.py
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main app with routing
│   │   ├── api.js             # Axios API client
│   │   ├── components/
│   │   │   ├── Sidebar.jsx    # Navigation sidebar
│   │   │   └── StatCard.jsx   # Metric display card
│   │   └── pages/
│   │       ├── Dashboard.jsx   # Main dashboard
│   │       ├── Transport.jsx  # Transport module
│   │       ├── Food.jsx       # Food module
│   │       ├── Waste.jsx      # Waste module
│   │       └── Energy.jsx     # Energy module
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
└── PLANNING.md                 # This file
```

---

## 🌐 Deployment to GitHub

### **Step 1: Prepare for Deployment**

**Frontend - Vercel (Recommended)**

1. Push your code to GitHub
2. Go to: https://vercel.com
3. Import your repository
4. Set root directory: `frontend`
5. Set build command: `npm run build`
6. Set output directory: `dist`
7. **Add environment variable:** `VITE_API_URL=https://your-backend-url.com`
8. Deploy!

**Backend - Railway/Render/Fly.io (Recommended)**

1. Push your code to GitHub
2. Choose platform (Railway is easiest)
3. Import repository
4. Set start command: `python main.py`
5. Add required environment variables
6. Deploy!

### **Step 2: Update Frontend API URL**

Edit `frontend/src/api.js`:

```javascript
import axios from "axios";

// For production, use your deployed backend URL
const api = axios.create({ 
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000" 
});

export default api;
```

---

## 🧪 Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend loads at localhost:5173
- [ ] Dashboard displays metrics
- [ ] All 5 modules are navigable
- [ ] API calls return data (check browser console)
- [ ] No CORS errors in console
- [ ] Responsive on mobile view

---

## 📖 Documentation

- **API Integration Guide:** `backend/API_INTEGRATION_GUIDE.md`
- **Backend README:** `backend/README.md`
- **Integration Examples:** `backend/INTEGRATION_EXAMPLES.py`

---

## 🏆 Hackathon Winning Tips

### **Must-Have Features**
1. ✅ Real data from at least 2 modules
2. ✅ Live dashboard updating automatically
3. ✅ Sustainability metrics visualization
4. ✅ Mobile-responsive design

### **Impressive Features**
1. 🚀 Real-time WebSocket updates
2. 🚀 Map visualization (Google Maps)
3. 🚀 AI/ML-based predictions
4. 🚀 IoT sensor integration
5. 🚀 Environmental impact calculations

### **Presentation Tips**
1. Show live demo (not screenshots)
2. Highlight real API integrations
3. Show before/after metrics
4. Explain the environmental impact
5. Show how it connects to city systems

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Implement real API integrations
4. Test thoroughly
5. Submit pull request

---

## 📝 License

MIT License - Free to use for hackathons and educational purposes.

---

## 🙏 Acknowledgments

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** FastAPI + Pydantic
- **Icons:** Lucide React
- **Charts:** Recharts

---

**Built for Smart City Hackathons** 🏙️

# SURO Backend - Smart Urban Resource Optimizer

FastAPI backend for real-time city resource management and optimization.

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- pip

### Installation & Setup

```bash
# 1. Navigate to backend folder
cd backend

# 2. Activate virtual environment (if not already active)
# Windows:
.\venv\Scripts\Activate.ps1

# Mac/Linux:
source venv/bin/activate

# 3. Install dependencies (if needed)
pip install -r requirements.txt

# 4. Start the server
uvicorn main:app --reload
```

Server will start at: **http://localhost:8000**

### Access API Documentation
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

---

## 📁 Project Structure

```
backend/
├── main.py                    # FastAPI application entry point
├── models.py                  # Pydantic data models
├── routes/
│   ├── __init__.py
│   ├── dashboard.py          # Dashboard endpoints
│   ├── transport.py          # Transport optimization
│   ├── food.py               # Food redistribution
│   ├── waste.py              # Waste management
│   └── energy.py             # Energy management
├── venv/                     # Python virtual environment
├── requirements.txt          # Project dependencies
└── API_INTEGRATION_GUIDE.md # Complete integration instructions
```

---

## 🔌 API Endpoints

### Dashboard
- `GET /dashboard/summary` - Overall city metrics summary

### Transport
- `GET /transport/optimize` - Get optimized delivery route
- `GET /transport/live-traffic` - Real-time traffic data

### Food Redistribution
- `GET /food/surplus` - Available surplus food items
- `GET /food/stats` - Food redistribution statistics

### Waste Management
- `GET /waste/status` - Real-time bin status across zones

### Energy Management
- `GET /energy/forecast` - 24-hour demand forecast
- `GET /energy/hourly-trend` - Hourly consumption trends

### Health
- `GET /health` - API health check
- `GET /` - Root endpoint with API info

---

## 📊 Data Models

All endpoints return structured data with Pydantic validation.

**Key Models:**
- `DashboardSummary` - System-wide metrics
- `TransportOptimizationResponse` - Route data
- `SurplusFood` - Food item details
- `BinStatus` - Waste bin information
- `EnergyForecast` - Energy predictions

See `models.py` for complete schema definitions.

---

## 🔗 Integrating Real APIs

The current implementation uses mock data. To integrate real data:

1. **Read**: `API_INTEGRATION_GUIDE.md` for step-by-step instructions
2. **Identify**: Your data sources (APIs, IoT sensors, databases)
3. **Implement**: Replace mock data in route handlers
4. **Test**: Verify endpoints with real data

### Recommended Integrations:
- **Traffic**: Google Maps, OSRM, HERE Maps
- **Food**: OLIO, POS systems, NGO databases
- **Waste**: IoT sensors (MQTT), smart bins
- **Energy**: Utility APIs, NREL, weather services

---

## 🧪 Testing

### Test all endpoints:
```python
python test_api.py
```

### Manual API testing:
```bash
# In PowerShell/terminal
curl http://localhost:8000/health
curl http://localhost:8000/dashboard/summary
curl http://localhost:8000/waste/status
```

Or use Swagger UI at: http://localhost:8000/docs

---

## 📦 Dependencies

```
fastapi==0.104.1
uvicorn==0.24.0
pydantic==2.5.0
python-dotenv==1.0.0
httpx==0.25.1
requests==2.31.0
```

See `requirements.txt` for complete list.

---

## 🔧 Configuration

Create `.env` file in backend folder:

```env
# API Keys (if integrating real services)
GOOGLE_MAPS_API_KEY=your_key
NREL_API_KEY=your_key
OPENWEATHER_API_KEY=your_key

# Database
DATABASE_URL=postgresql://user:password@localhost/suro_db

# Server
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

---

## 🚨 Troubleshooting

### "Module not found" error
```bash
pip install -r requirements.txt
```

### Port 8000 already in use
```powershell
# Find and kill process
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### Virtual environment not working
```powershell
# Recreate venv
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

---

## 📖 Documentation

- **Complete Integration Guide**: See `API_INTEGRATION_GUIDE.md`
- **API Docs**: http://localhost:8000/docs (Swagger)
- **Code Examples**: Check route handlers in `routes/` folder

---

## 🤝 Contributing

To add new endpoints:

1. Add data model to `models.py`
2. Create new router file or add to existing in `routes/`
3. Import and include router in `main.py`

Example:
```python
# models.py
class MyData(BaseModel):
    field1: str
    field2: int

# routes/mymodule.py
from fastapi import APIRouter

router = APIRouter()

@router.get("/endpoint", response_model=MyData)
async def get_data():
    return MyData(field1="value", field2=42)

# main.py
from routes.mymodule import router as mymodule_router
app.include_router(mymodule_router, prefix="/mymodule")
```

---

## 📝 License

Project for hackathon/educational purposes.

---

## 🎯 Next Steps

1. ✅ Start backend server
2. ✅ Test endpoints with Swagger UI
3. 📖 Read `API_INTEGRATION_GUIDE.md` for real data integration
4. 🔗 Connect real APIs (Google Maps, NREL, etc.)
5. 🚀 Deploy and present at hackathon!

---

**Questions?** Check `API_INTEGRATION_GUIDE.md` for comprehensive integration guide and examples.

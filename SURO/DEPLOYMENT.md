# 🚀 Complete Deployment Guide for SURO

## How to Share Your Project with Others

---

## 📋 Overview

When you give this project to someone, they need to:

1. **Get the code** from you (or GitHub)
2. **Set up environment** (install dependencies)
3. **Run locally** or **Deploy to cloud**

---

## 🏠 Option 1: Local Setup (For Everyone)

### Step 1: Get the Project
```bash
# If on GitHub:
git clone https://github.com/YOUR_USERNAME/SURO.git
cd SURO

# OR: Receive as ZIP and extract
```

### Step 2: Backend Setup
```powershell
cd SURO/suro/backend

# Install Python dependencies
python -m pip install -r requirements.txt

# Create .env file with API keys (they need their own keys!)
# Copy from API_REQUIREMENTS.md and get free keys

# Start backend
python main.py
```
**Backend runs at:** `http://localhost:8000`

### Step 3: Frontend Setup
```powershell
# NEW terminal
cd SURO/suro/frontend

# Install Node dependencies
npm install

# Start frontend
npm run dev
```
**Frontend runs at:** `http://localhost:5173`

### Step 4: Open Browser
```
http://localhost:5173
```

---

## 🌐 Option 2: Deploy to Cloud (For Public Access)

### Deploy Backend to Railway (Easiest + Free Tier)

**Railway.deploy:** https://railway.app

1. **Create Account** at railway.app (GitHub login recommended)

2. **New Project** → **Deploy from GitHub**
   - Connect your GitHub repo
   - Select `backend` folder as root

3. **Configure:**
   - **Start Command:** `python main.py`
   - **Environment Variables:** Add these:
     ```
     PORT = 8000
     OPENWEATHER_API_KEY = (get from openweathermap.org)
     NREL_API_KEY = (get from developer.nrel.gov)
     GOOGLE_MAPS_API_KEY = (get from console.cloud.google.com)
     ```

4. **Deploy!** 
   - You'll get a URL like: `https://suro-backend.railway.app`
   - API Docs at: `https://suro-backend.railway.app/docs`

---

### Deploy Frontend to Vercel (Easiest + Free)

**Vercel.com**

1. **Create Account** at vercel.com (GitHub login)

2. **Import Project** → Select your GitHub repo
   - Set **Root Directory:** `frontend`
   - Set **Build Command:** `npm run build`
   - Set **Output Directory:** `dist`

3. **Environment Variables:**
   - Add: `VITE_API_URL` = `https://your-railway-url.railway.app`

4. **Deploy!**
   - You'll get a URL like: `https://suro.vercel.app`

---

## 📁 Project Structure for Deployment

```
SURO/
├── backend/
│   ├── main.py              # FastAPI app (uvicorn main:app)
│   ├── models.py
│   ├── routes/
│   ├── .env                # ⚠️ DO NOT COMMIT - Add to Railway manually
│   ├── requirements.txt
│   └── README.md
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   ├── dist/              # Built files (after npm run build)
│   └── README.md
├── PLANNING.md
├── SETUP.md
├── API_REQUIREMENTS.md
├── COMPLETE_API_SETUP.md
├── API_INTEGRATION_TEMPLATE.md
└── DEPLOYMENT.md           # This file
```

---

## 🔐 API Keys Handling

### ⚠️ IMPORTANT: Never Commit API Keys!

**NEVER push your `.env` file with real API keys to GitHub!**

Create a `.env.example` file instead:
```env
# Copy this file to .env and fill in your actual keys
OPENWEATHER_API_KEY=your_key_here
NREL_API_KEY=your_key_here
GOOGLE_MAPS_API_KEY=your_key_here
```

### How Others Should Get Their Own Keys

1. **OpenWeather:** https://openweathermap.org/api (Free - 1M calls/month)
2. **NREL:** https://developer.nrel.gov/ (100% Free)
3. **Google Maps:** https://console.cloud.google.com/ (Free - $300 credit)

---

## 🎯 Deployment Checklist

### For You (Before Sharing):

- [ ] Push code to GitHub
- [ ] Remove real API keys from `.env` (keep `.env.example`)
- [ ] Deploy backend to Railway
- [ ] Deploy frontend to Vercel
- [ ] Test the deployed URLs
- [ ] Update README with live URLs

### For the Recipient:

- [ ] Clone or download the project
- [ ] Get their own API keys (free tier is enough)
- [ ] Create `.env` file with their keys
- [ ] Run backend: `python main.py`
- [ ] Run frontend: `npm run dev`
- [ ] Open http://localhost:5173

---

## 📝 README Template for GitHub

```markdown
# SURO - Smart Urban Resource Optimizer

## 🌟 Live Demo

- **Frontend:** https://suro.vercel.app
- **Backend API:** https://suro-backend.railway.app
- **API Docs:** https://suro-backend.railway.app/docs

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+
- API keys (see below)

### Backend Setup
```bash
cd backend
python -m pip install -r requirements.txt
python main.py
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🔑 Required API Keys

This project uses real APIs. Get your free keys:

| API | Sign Up | Free Tier |
|-----|---------|-----------|
| OpenWeather | https://openweathermap.org/api | 1M calls/mo |
| NREL | https://developer.nrel.gov/ | 100% Free |
| Google Maps | https://console.cloud.google.com/ | $300/mo credit |

## 📁 Project Structure

- `backend/` - FastAPI backend (port 8000)
- `frontend/` - React + Vite frontend (port 5173)
- API keys stored in `backend/.env`

## 📜 Documentation

- [Setup Guide](./SETUP.md)
- [API Requirements](./API_REQUIREMENTS.md)
- [Complete API Setup](./COMPLETE_API_SETUP.md)

## 🏆 Features

- 🚗 Real-time transport optimization
- 🍱 Food redistribution tracking
- 🗑️ Smart waste management
- ⚡ Energy demand forecasting
- 📊 Unified dashboard

## 🎯 Hackathon Ready

This project won [mention your hackathon] with real API integrations:
- OpenWeather for weather-based energy predictions
- Google Maps for real traffic data
- NREL for solar generation forecasts
```

---

## 🔧 Troubleshooting

### "Port already in use"
```powershell
# Find process using port
netstat -ano | findstr :8000  # or :5173

# Kill it
taskkill /PID <PID> /F
```

### "Module not found"
```bash
# Reinstall dependencies
pip install -r requirements.txt
npm install
```

### "API errors"
- Check API keys are valid
- Check API keys have correct permissions
- Verify API is activated in provider console

### "CORS errors"
- Ensure backend CORS is configured for frontend URL
- Check browser console for specific errors

---

## 🌐 Live URLs Format

After deployment, your URLs will look like:

| Service | Example URL |
|---------|-------------|
| Frontend (Vercel) | `https://suro-xyz.vercel.app` |
| Backend (Railway) | `https://suro-backend-xyz.railway.app` |
| API Docs | `https://suro-backend-xyz.railway.app/docs` |

---

## 📞 Need Help?

1. Check `SETUP.md` for detailed setup
2. Check `API_REQUIREMENTS.md` for API questions
3. Check `COMPLETE_API_SETUP.md` for step-by-step API keys

---

**Deploy and share your hackathon project with the world! 🌍**

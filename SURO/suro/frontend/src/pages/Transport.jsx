import { useEffect, useState } from "react";
import api from "../api";
import ApiInfoModal from "../components/ApiInfoModal";
import { Info } from "lucide-react";
import { generateMockTransport, generateMockTraffic } from "../utils/mockData";

export default function Transport() {
  const [route, setRoute] = useState(null);
  const [traffic, setTraffic] = useState([]);
  const [showApiInfo, setShowApiInfo] = useState(false);

  useEffect(() => {
    api
      .get("/transport/optimize")
      .then((r) => setRoute(r.data))
      .catch(() => setRoute(generateMockTransport()));

    api
      .get("/transport/live-traffic")
      .then((r) => setTraffic(r.data))
      .catch(() => setTraffic(generateMockTraffic()));
  }, []);

  // Convert congestion level string to percentage
  const congestionToPercent = (level) => {
    if (level === "high") return 85;
    if (level === "medium") return 50;
    return 25;
  };

  const congestionColor = (level) => {
    if (level === "high") return "bg-red-500";
    if (level === "medium") return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">🚗 Transport Optimization</h2>
        <button
          onClick={() => setShowApiInfo(true)}
          className="flex items-center gap-2 bg-sky-500/20 text-sky-400 px-4 py-2 rounded-lg hover:bg-sky-500/30 transition"
        >
          <Info size={18} />
          How It Works
        </button>
      </div>

      <ApiInfoModal
        isOpen={showApiInfo}
        onClose={() => setShowApiInfo(false)}
        title="🚗 Smart Transport"
        description="Uses Google Maps API to find optimal routes considering real-time traffic conditions, reducing fuel consumption and CO2 emissions."
        endpoints={[
          {
            method: "GET",
            path: "/transport/optimize",
            description: "Get optimized route with distance, time, and environmental savings",
          },
          {
            method: "GET",
            path: "/transport/live-traffic",
            description: "Get real-time traffic conditions for all major roads",
          },
        ]}
        mockNote="Showing demo data. Real data from Google Maps API when available."
      />

      {route && (
        <div className="bg-[#1e293b] rounded-xl p-6 border border-slate-700 space-y-4">
          <h3 className="text-lg font-semibold text-sky-400">Optimized Route</h3>
          <div className="flex flex-wrap gap-2 items-center">
            {route.optimized_route.map((stop, i) => (
              <span key={i} className="flex items-center gap-1">
                <span className="bg-sky-500/20 text-sky-300 px-3 py-1 rounded-full text-sm">
                  {stop}
                </span>
                {i < route.optimized_route.length - 1 && (
                  <span className="text-slate-500">→</span>
                )}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="bg-slate-800 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-white">
                {route.total_distance_km} km
              </p>
              <p className="text-slate-400 text-xs mt-1">Total Distance</p>
            </div>
            <div className="bg-slate-800 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-white">
                {route.estimated_time_min} min
              </p>
              <p className="text-slate-400 text-xs mt-1">Est. Time</p>
            </div>
            <div className="bg-slate-800 rounded-lg p-4 text-center">
              <p className="text-2xl font-bold text-green-400">
                {route.fuel_saved_liters}L
              </p>
              <p className="text-slate-400 text-xs mt-1">Fuel Saved</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-[#1e293b] rounded-xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-sky-400 mb-4">
          Live Traffic Conditions
        </h3>
        <div className="space-y-3">
          {traffic.map((t, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="w-40 text-slate-300 text-sm">{t.road_name}</span>
              <div className="flex-1 bg-slate-700 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${congestionColor(t.congestion_level)}`}
                  style={{ width: `${congestionToPercent(t.congestion_level)}%` }}
                />
              </div>
              <span className="text-slate-400 text-sm w-20 capitalize">
                {t.congestion_level}
              </span>
              <span className="text-slate-300 text-sm w-20">
                {t.avg_speed_kmh} km/h
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#1e293b] rounded-xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-sky-400 mb-4">
          Environmental Impact
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-green-400">🌱</p>
            <p className="text-xl font-bold text-green-400 mt-2">
              {route?.co2_reduced_kg || 0} kg
            </p>
            <p className="text-slate-400 text-sm mt-1">CO2 Reduced</p>
          </div>
          <div className="bg-slate-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-sky-400">⛽</p>
            <p className="text-xl font-bold text-sky-400 mt-2">
              {route?.fuel_saved_liters || 0}L
            </p>
            <p className="text-slate-400 text-sm mt-1">Fuel Saved</p>
          </div>
        </div>
      </div>
    </div>
  );
}

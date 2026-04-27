import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import api from "../api";
import ApiInfoModal from "../components/ApiInfoModal";
import { Info } from "lucide-react";
import { generateMockEnergy } from "../utils/mockData";

export default function Energy() {
  const [forecast, setForecast] = useState([]);
  const [trend, setTrend] = useState([]);
  const [showApiInfo, setShowApiInfo] = useState(false);

  useEffect(() => {
    api
      .get("/energy/forecast")
      .then((r) => setForecast(r.data))
      .catch(() => setForecast(generateMockEnergy().forecast));

    api
      .get("/energy/hourly-trend")
      .then((r) => setTrend(r.data))
      .catch(() => setTrend(generateMockEnergy().trend));
  }, []);

  const loadColor = {
    high: "text-red-400",
    medium: "text-yellow-400",
    low: "text-green-400",
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">⚡ Energy Management</h2>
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
        title="⚡ Smart Energy Management"
        description="Uses weather data and solar predictions to forecast energy demand and renewable generation. Recommends optimal times to shift loads to maximize renewable utilization and maintain grid stability."
        endpoints={[
          {
            method: "GET",
            path: "/energy/forecast",
            description: "24-hour demand forecast with renewable percentage per hour",
          },
          {
            method: "GET",
            path: "/energy/hourly-trend",
            description: "Historical and real-time hourly data on demand vs renewable generation",
          },
        ]}
        mockNote="Showing demo data integrating OpenWeather (weather) and NREL Solar (generation)."
      />

      <div className="bg-[#1e293b] rounded-xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-sky-400 mb-4">
          24-Hour Demand Forecast
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="hour" tick={{ fill: "#94a3b8", fontSize: 11 }} />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #475569",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="demand_mwh"
              stroke="#38bdf8"
              strokeWidth={2}
              dot={false}
              name="Demand (MWh)"
            />
            <Line
              type="monotone"
              dataKey="renewable_mwh"
              stroke="#a78bfa"
              strokeWidth={2}
              dot={false}
              name="Renewable (MWh)"
              strokeDasharray="5 5"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {forecast.slice(0, 6).map((f, i) => (
          <div
            key={i}
            className="bg-[#1e293b] rounded-xl p-5 border border-slate-700"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-white">{f.hour}:00</h3>
              <span
                className={`text-xs font-bold px-2 py-1 rounded ${
                  f.forecast_load === "high"
                    ? "bg-red-500/20 text-red-400"
                    : f.forecast_load === "medium"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : "bg-green-500/20 text-green-400"
                }`}
              >
                {f.forecast_load.toUpperCase()}
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Predicted Demand</span>
                <span className="text-sky-400 font-bold">
                  {f.predicted_demand_mwh} MWh
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Renewable</span>
                <span className="text-green-400 font-bold">
                  {f.renewable_percentage}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#1e293b] rounded-xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-sky-400 mb-4">
          Grid Health Summary
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-sky-400">
              {forecast[0]?.predicted_demand_mwh || "--"} MWh
            </p>
            <p className="text-slate-400 text-xs mt-1">Current Demand</p>
          </div>
          <div className="bg-slate-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-green-400">
              {forecast[0]?.renewable_percentage || "--"}%
            </p>
            <p className="text-slate-400 text-xs mt-1">Renewable Mix</p>
          </div>
          <div className="bg-slate-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-yellow-400">STABLE</p>
            <p className="text-slate-400 text-xs mt-1">Grid Status</p>
          </div>
        </div>
      </div>
    </div>
  );
}

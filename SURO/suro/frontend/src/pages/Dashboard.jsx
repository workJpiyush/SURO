import { useEffect, useState } from "react";
import api from "../api";
import StatCard from "../components/StatCard";
import ApiInfoModal from "../components/ApiInfoModal";
import { Info } from "lucide-react";
import { generateMockDashboard } from "../utils/mockData";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [showApiInfo, setShowApiInfo] = useState(false);

  useEffect(() => {
    api
      .get("/dashboard/summary")
      .then((r) => setData(r.data))
      .catch(() => setData(generateMockDashboard()));

    const interval = setInterval(
      () =>
        api
          .get("/dashboard/summary")
          .then((r) => setData(r.data))
          .catch(() => setData(generateMockDashboard())),
      10000
    );
    return () => clearInterval(interval);
  }, []);

  if (!data)
    return <div className="text-slate-400 p-8">Loading dashboard...</div>;

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-black">Dashboard Overview</h2>
          <p className="text-slate-400 text-sm mt-1">
            Live city resource intelligence
          </p>
        </div>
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
        title="📊 Dashboard"
        description="Unified view of all city resources. Aggregates data from Transport, Food, Waste, and Energy modules to show overall sustainability score and critical alerts."
        endpoints={[
          {
            method: "GET",
            path: "/dashboard/summary",
            description: "Get aggregated summary of all modules with key metrics and alerts",
          },
        ]}
        mockNote="Dashboard combines real-time data from all modules. Showing mock data for demo."
      />

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Routes Optimized"
          value={data.transport.routes_optimized}
          unit="today"
          icon="🚗"
          color="sky"
        />
        <StatCard
          title="Food Redistributed"
          value={`${data.food.kg_redistributed_today}kg`}
          unit={`${data.food.meals_saved} meals saved`}
          icon="🍱"
          color="green"
        />
        <StatCard
          title="Waste Zones"
          value={data.waste.total_fill_pct + "%"}
          unit={`${data.waste.urgent_zones} urgent`}
          icon="🗑"
          color="yellow"
        />
        <StatCard
          title="Renewable Mix"
          value={`${data.energy.renewable_mix_pct}%`}
          unit={data.energy.grid_status}
          icon="⚡"
          color="green"
        />
      </div>

      {/* Sustainability Score */}
      <div className="bg-gradient-to-r from-sky-900/50 to-green-900/50 rounded-xl p-8 border border-sky-500/50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">
              🌍 Overall Sustainability Score
            </h3>
            <p className="text-slate-300 text-sm">
              Based on all modules: Transport efficiency, Food waste reduction, Waste management, Energy sustainability
            </p>
          </div>
          <div className="text-center">
            <div className="text-6xl font-bold text-green-400">
              {data.overall_sustainability_score}
            </div>
            <p className="text-slate-400 mt-2">out of 100</p>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">🔔 Active Alerts</h3>
        <div className="space-y-3">
          {data.alerts && data.alerts.length > 0 ? (
            data.alerts.map((alert, i) => (
              <div
                key={i}
                className={`border-l-4 rounded-lg p-4 text-sm ${
                  alert.type === "warning"
                    ? "border-yellow-500 bg-yellow-500/10 text-yellow-300"
                    : alert.type === "success"
                    ? "border-green-500 bg-green-500/10 text-green-300"
                    : "border-sky-500 bg-sky-500/10 text-sky-300"
                }`}
              >
                <span className="font-semibold uppercase text-xs mr-2">
                  [{alert.type}]
                </span>
                {alert.message}
              </div>
            ))
          ) : (
            <div className="border-l-4 border-green-500 bg-green-500/10 rounded-lg p-4 text-green-300 text-sm">
              ✓ All systems operating normally
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

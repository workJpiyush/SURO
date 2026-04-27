import { useEffect, useState } from "react";
import api from "../api";
import ApiInfoModal from "../components/ApiInfoModal";
import { Info } from "lucide-react";
import { generateMockFood } from "../utils/mockData";

const statusColor = {
  Pending: "text-yellow-400",
  "In Transit": "text-sky-400",
  Delivered: "text-green-400",
};

export default function Food() {
  const [surplus, setSurplus] = useState([]);
  const [stats, setStats] = useState(null);
  const [showApiInfo, setShowApiInfo] = useState(false);

  useEffect(() => {
    api
      .get("/food/surplus")
      .then((r) => setSurplus(r.data))
      .catch(() => setSurplus(generateMockFood().surplus));

    api
      .get("/food/stats")
      .then((r) => setStats(r.data))
      .catch(() => setStats(generateMockFood().stats));
  }, []);

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">🍱 Food Redistribution</h2>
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
        title="🍱 Food Redistribution"
        description="Real-time surplus food matching system. Connects restaurants, markets, and bakeries with food charities and shelters, reducing food waste while helping communities."
        endpoints={[
          {
            method: "GET",
            path: "/food/surplus",
            description: "List of available surplus food for redistribution",
          },
          {
            method: "GET",
            path: "/food/stats",
            description: "Statistics on redistribution, meals saved, and waste reduced",
          },
        ]}
        mockNote="Showing demo data with realistic food redistribution examples."
      />

      {stats && (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            {
              label: "Redistributed",
              value: `${stats.total_redistributed_kg}kg`,
              color: "text-green-400",
            },
            {
              label: "Meals Saved",
              value: stats.meals_saved,
              color: "text-sky-400",
            },
            {
              label: "Waste Reduced",
              value: `${stats.waste_reduced_pct}%`,
              color: "text-yellow-400",
            },
            {
              label: "Active Transfers",
              value: stats.active_transfers,
              color: "text-purple-400",
            },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-[#1e293b] rounded-xl p-5 border border-slate-700 text-center"
            >
              <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-slate-400 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="bg-[#1e293b] rounded-xl p-6 border border-slate-700">
        <h3 className="text-lg font-semibold text-sky-400 mb-4">
          Surplus Food Transfers
        </h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-400 text-left border-b border-slate-700">
              <th className="pb-3">Source</th>
              <th className="pb-3">Destination</th>
              <th className="pb-3">Qty (kg)</th>
              <th className="pb-3">Type</th>
              <th className="pb-3">Est. Save (kg)</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {surplus.map((f) => (
              <tr
                key={f.id}
                className="border-b border-slate-800 hover:bg-slate-800/50"
              >
                <td className="py-3 text-white">{f.source}</td>
                <td className="py-3 text-slate-300">{f.delivery_location}</td>
                <td className="py-3 text-white font-semibold">
                  {f.quantity_kg}
                </td>
                <td className="py-3 text-slate-400">{f.food_type}</td>
                <td className="py-3 text-orange-400">{f.estimated_kg_to_save}kg</td>
                <td className={`py-3 font-medium ${statusColor[f.status]}`}>
                  {f.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import api from "../api";
import ApiInfoModal from "../components/ApiInfoModal";
import { Info } from "lucide-react";
import { generateMockWaste } from "../utils/mockData";

export default function Waste() {
  const [status, setStatus] = useState([]);
  const [showApiInfo, setShowApiInfo] = useState(false);

  useEffect(() => {
    api
      .get("/waste/status")
      .then((r) => setStatus(r.data))
      .catch(() => setStatus(generateMockWaste()));

    const i = setInterval(
      () =>
        api
          .get("/waste/status")
          .then((r) => setStatus(r.data))
          .catch(() => setStatus(generateMockWaste())),
      15000
    );
    return () => clearInterval(i);
  }, []);

  const color = (pct) =>
    pct > 80 ? "bg-red-500" : pct > 60 ? "bg-yellow-500" : "bg-green-500";

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-black">🗑 Waste Management</h2>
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
        title="🗑️ Smart Waste Management"
        description="IoT sensors track waste bin fill levels in real-time. System predicts when bins will be full and optimizes collection routes to save fuel and reduce unnecessary trips."
        endpoints={[
          {
            method: "GET",
            path: "/waste/status",
            description: "Real-time status of all waste bins (fill %, priority, hours to full)",
          },
        ]}
        mockNote="Showing demo data from 5 zones with realistic fill levels and collection priorities."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {status.map((bin, i) => (
          <div
            key={i}
            className={`bg-[#1e293b] rounded-xl p-5 border ${
              bin.needs_collection ? "border-red-500" : "border-slate-700"
            }`}
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-white">{bin.zone}</h3>
              {bin.needs_collection && (
                <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full">
                  ⚠ Urgent
                </span>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Current Fill</span>
                <span className="text-white font-bold">{bin.current_fill_pct}%</span>
              </div>
              <div className="bg-slate-700 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${color(
                    bin.current_fill_pct
                  )}`}
                  style={{ width: `${bin.current_fill_pct}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-400 mt-2">
                <span>Full in {bin.hours_to_full}h</span>
                <span>Priority: {bin.collection_priority}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

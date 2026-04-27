export default function StatCard({ title, value, unit, icon, color = "sky" }) {
  const colors = {
    sky: "text-sky-400 bg-sky-400/10",
    green: "text-green-400 bg-green-400/10",
    yellow: "text-yellow-400 bg-yellow-400/10",
    red: "text-red-400 bg-red-400/10",
  };
  return (
    <div className="bg-[#1e293b] rounded-xl p-5 border border-slate-700">
      <div className="flex items-center justify-between mb-3">
        <span className="text-slate-400 text-sm">{title}</span>
        <span className={`text-2xl p-2 rounded-lg ${colors[color]}`}>
          {icon}
        </span>
      </div>
      <p className="text-3xl font-bold text-white">{value}</p>
      {unit && <p className="text-slate-400 text-xs mt-1">{unit}</p>}
    </div>
  );
}

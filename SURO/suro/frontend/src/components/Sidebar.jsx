import { NavLink } from "react-router-dom";
import { Home, LayoutDashboard, Truck, Utensils, Trash2, Zap, Info } from "lucide-react";

const links = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/transport", icon: Truck, label: "Transport" },
  { to: "/food", icon: Utensils, label: "Food" },
  { to: "/waste", icon: Trash2, label: "Waste" },
  { to: "/energy", icon: Zap, label: "Energy" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-[#1e293b] flex flex-col p-6 gap-2 border-r border-slate-700">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-sky-400">⚡ SURO</h1>
        <p className="text-xs text-slate-400 mt-1">
          Smart Urban Resource Optimizer
        </p>
      </div>
      {links.map(({ to, icon, label }) => {
        const Icon = icon;
        return (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all
        ${isActive ? "bg-sky-500/20 text-sky-400" : "text-slate-400 hover:bg-slate-700 hover:text-white"}`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        );
      })}
    </aside>
  );
}

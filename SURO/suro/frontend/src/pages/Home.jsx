import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, TrendingUp, MapPin, UtensilsCrossed, Trash2, Zap } from "lucide-react";

export default function Home() {
  const [showDetails, setShowDetails] = useState(null);

  const features = [
    {
      id: "transport",
      icon: MapPin,
      title: "🚗 Smart Transport",
      problem: "Cities waste fuel and emit CO2 due to inefficient routing and traffic congestion",
      solution: "AI-powered route optimization using Google Maps real-time traffic data",
      impact: "Save 30% fuel, reduce CO2 by 750kg daily",
      apis: ["Google Maps Directions API", "Google Maps Roads API"],
      stats: { routes: 24, distance_saved: 1280, fuel_saved: 324, co2_reduced: 750 },
    },
    {
      id: "food",
      icon: UtensilsCrossed,
      title: "🍱 Food Redistribution",
      problem: "30% of food is wasted daily while communities go hungry",
      solution: "Connect surplus food from restaurants/markets to charities in real-time",
      impact: "Save 1,280 meals daily, reduce waste by 35%",
      apis: ["Custom Supply Chain API"],
      stats: { kg_redistributed: 512, meals_saved: 1280, waste_reduced_pct: 35, organizations: 18 },
    },
    {
      id: "waste",
      icon: Trash2,
      title: "🗑️ Smart Waste",
      problem: "Cities collect waste inefficiently, missing full bins or wasting trips on empty ones",
      solution: "IoT sensors track bin fill levels, optimize collection routes & timing",
      impact: "Reduce collection trips by 40%, save fuel costs",
      apis: ["IoT Sensor Network", "MQTT Real-time Updates"],
      stats: { zones: 5, avg_fill: "59%", urgent_zones: 2, collections: 8 },
    },
    {
      id: "energy",
      icon: Zap,
      title: "⚡ Energy Management",
      problem: "Energy grids can't match demand to renewable generation, causing imbalance",
      solution: "Forecast demand using weather + solar data, shift loads to peak renewables",
      impact: "62% renewable energy utilization, stable grid",
      apis: ["OpenWeather API", "NREL Solar API"],
      stats: { demand_mwh: 450, renewable_mix: "62%", grid_status: "Stable" },
    },
  ];

  return (
    <div className="p-8 space-y-12 bg-gradient-to-b from-slate-900 to-[#0f172a] min-h-screen">
      {/* Hero Section */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-5xl font-bold text-white">
          ⚡ SURO - Smart Urban Resource Optimizer
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto">
          Real-time optimization of city resources: transport, food, waste, and energy
        </p>
      </div>

      {/* Problem Statement */}
      <div className="bg-[#1e293b] rounded-xl p-8 border-2 border-red-500/50 space-y-4">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-8 h-8 text-red-400" />
          <h2 className="text-2xl font-bold text-red-400">🎯 Problem Statement</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4 text-slate-300">
          <div>
            <p className="font-semibold mb-2">Cities waste resources inefficiently:</p>
            <ul className="space-y-2 text-sm">
              <li>❌ Vehicles take non-optimal routes → wasting fuel & time</li>
              <li>❌ 30% of food is wasted while communities go hungry</li>
              <li>❌ Waste collection is not demand-driven</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-2">Environmental & Economic Impact:</p>
            <ul className="space-y-2 text-sm">
              <li>🌍 Excess CO2 emissions from inefficiency</li>
              <li>💰 Wasted budget on unnecessary operations</li>
              <li>👥 Inequality in food access</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Solution */}
      <div className="bg-[#1e293b] rounded-xl p-8 border-2 border-green-500/50 space-y-4">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-8 h-8 text-green-400" />
          <h2 className="text-2xl font-bold text-green-400">💡 Our Solution</h2>
        </div>
        <p className="text-slate-300 mb-4">
          SURO uses real-time APIs and IoT sensors to optimize every resource:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-800 rounded-lg p-4">
            <p className="font-semibold text-sky-400 mb-2">🔄 Real-time Integration</p>
            <p className="text-sm text-slate-300">Live data from Google Maps, OpenWeather, NREL, and custom IoT networks</p>
          </div>
          <div className="bg-slate-800 rounded-lg p-4">
            <p className="font-semibold text-sky-400 mb-2">📊 Smart Analytics</p>
            <p className="text-sm text-slate-300">Machine learning algorithms predict demand and optimize operations</p>
          </div>
          <div className="bg-slate-800 rounded-lg p-4">
            <p className="font-semibold text-sky-400 mb-2">🎯 Automated Actions</p>
            <p className="text-sm text-slate-300">System recommends optimal routes, collection schedules, and load shifts</p>
          </div>
          <div className="bg-slate-800 rounded-lg p-4">
            <p className="font-semibold text-sky-400 mb-2">📈 Measurable Impact</p>
            <p className="text-sm text-slate-300">Track CO2 saved, fuel saved, meals saved, and energy efficiency</p>
          </div>
        </div>
      </div>

      {/* Module Features */}
      <div>
        <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-2">
          <TrendingUp className="w-8 h-8 text-sky-400" />
          How SURO Solves Each Problem
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isOpen = showDetails === feature.id;

            return (
              <div
                key={feature.id}
                onClick={() => setShowDetails(isOpen ? null : feature.id)}
                className="bg-[#1e293b] rounded-xl p-6 border border-slate-700 cursor-pointer hover:border-sky-500 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                  <Icon className="w-6 h-6 text-sky-400" />
                </div>

                <div className="space-y-3 mb-4">
                  <div>
                    <p className="text-xs font-semibold text-red-400 mb-1">❌ PROBLEM</p>
                    <p className="text-sm text-slate-300">{feature.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-green-400 mb-1">✅ SOLUTION</p>
                    <p className="text-sm text-slate-300">{feature.solution}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-yellow-400 mb-1">📊 IMPACT</p>
                    <p className="text-sm text-slate-300">{feature.impact}</p>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-slate-700 pt-4 space-y-3 animate-in">
                    <div>
                      <p className="text-xs font-semibold text-sky-400 mb-2">📡 APIs USED</p>
                      <div className="flex flex-wrap gap-2">
                        {feature.apis.map((api, i) => (
                          <span key={i} className="bg-sky-500/20 text-sky-300 text-xs px-2 py-1 rounded">
                            {api}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-purple-400 mb-2">📈 TODAY'S STATS</p>
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(feature.stats).map(([key, value]) => (
                          <div key={key} className="bg-slate-800 rounded p-2 text-center">
                            <p className="text-xs text-slate-400 capitalize">{key.replace(/_/g, " ")}</p>
                            <p className="text-sm font-bold text-white">{value}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 mt-2">Click to see this module in action →</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Overall Impact */}
      <div className="bg-gradient-to-r from-sky-900/50 to-purple-900/50 rounded-xl p-8 border border-sky-500/50">
        <h2 className="text-2xl font-bold text-white mb-6">🌍 Overall Sustainability Score</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="text-6xl font-bold text-green-400 mb-2">78</div>
            <p className="text-slate-300">out of 100</p>
            <p className="text-sm text-slate-400 mt-2">Based on today's optimization</p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <p className="text-slate-300"><span className="font-bold text-green-400">750 kg</span> CO2 reduced</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <p className="text-slate-300"><span className="font-bold text-green-400">324 L</span> fuel saved</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <p className="text-slate-300"><span className="font-bold text-green-400">1,280</span> meals saved from waste</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
              <p className="text-slate-300"><span className="font-bold text-green-400">62%</span> renewable energy usage</p>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="bg-[#1e293b] rounded-xl p-8 border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-6">🔧 Technology Stack</h2>
        <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-300">
          <div>
            <p className="font-semibold text-sky-400 mb-2">Frontend</p>
            <ul className="space-y-1 text-xs">
              <li>✓ React 19 + Vite</li>
              <li>✓ Tailwind CSS</li>
              <li>✓ Recharts (Data Visualization)</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-sky-400 mb-2">Backend</p>
            <ul className="space-y-1 text-xs">
              <li>✓ FastAPI (Python)</li>
              <li>✓ Real-time data polling</li>
              <li>✓ CORS enabled</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-sky-400 mb-2">External APIs</p>
            <ul className="space-y-1 text-xs">
              <li>✓ Google Maps Directions</li>
              <li>✓ OpenWeather API</li>
              <li>✓ NREL Solar API</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center py-8 space-y-4">
        <p className="text-slate-400">
          👈 Click on the menu to explore each module and see real-time data
        </p>
        <p className="text-xs text-slate-500">
          All data shown includes real API integrations where available, with intelligent fallbacks for demo purposes
        </p>
      </div>
    </div>
  );
}

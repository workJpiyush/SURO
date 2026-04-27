import { X, Info } from "lucide-react";

export default function ApiInfoModal({ isOpen, onClose, title, description, endpoints, mockNote }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1e293b] rounded-xl border border-slate-700 max-w-md w-full space-y-4">
        <div className="flex items-center justify-between border-b border-slate-700 p-4">
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-sky-400" />
            <h3 className="text-lg font-bold text-white">{title}</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div>
            <p className="text-sm text-slate-400 mb-2">Description</p>
            <p className="text-slate-300">{description}</p>
          </div>

          {endpoints && endpoints.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-sky-400 mb-2">📡 API Endpoints</p>
              <div className="space-y-2">
                {endpoints.map((endpoint, i) => (
                  <div key={i} className="bg-slate-800 rounded p-2 text-xs">
                    <p className="text-slate-200 font-mono">{endpoint.method} {endpoint.path}</p>
                    <p className="text-slate-400">{endpoint.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mockNote && (
            <div className="bg-purple-500/20 border border-purple-500/50 rounded p-3">
              <p className="text-xs text-purple-300">
                <span className="font-semibold">💜 Demo Data:</span> {mockNote}
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-slate-700 p-4">
          <button
            onClick={onClose}
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { 
  Compass, 
  Coins, 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  Activity, 
  Layers 
} from "lucide-react";

export default function Sidebar() {
  const { currentView, setCurrentView, systemMetrics } = useMarketplace();

  const menuItems = [
    { id: "driver", label: "Nearby Discovery", icon: Compass, badge: null },
    { id: "owner", label: "Owner Portal", icon: Coins, badge: null },
    { id: "event", label: "Event Simulator", icon: Sparkles, badge: systemMetrics.eventSurgeActive ? "ACTIVE" : null },
    { id: "admin", label: "Admin Deck", icon: ShieldCheck, badge: null },
    { id: "ai-iot", label: "AI & IoT Hub", icon: Cpu, badge: "LIVE" },
  ];

  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col h-full flex-shrink-0">
      {/* Brand Section */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-sky-400 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-[0_4px_15px_rgba(99,102,241,0.25)]">
            PL
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              ParkLot
            </h1>
            <span className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider block">
              Land Marketplace
            </span>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-4 py-6 overflow-y-auto space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                isActive
                  ? "bg-indigo-600/15 border border-indigo-500/20 text-white shadow-[inset_0_0_10px_rgba(99,102,241,0.05)]"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50 border border-transparent"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 ${isActive ? "text-indigo-400" : "text-slate-400 group-hover:text-slate-200"}`} />
                <span>{item.label}</span>
              </div>
              
              {item.badge && (
                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full tracking-wider ${
                  item.badge === "ACTIVE" 
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse" 
                    : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                }`}>
                  {item.badge}
                </span>
              )}

              {isActive && (
                <div className="absolute left-0 top-3 bottom-3 w-1 bg-indigo-500 rounded-r-md" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-slate-300 text-sm ring-2 ring-indigo-500/20">
          JD
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-white truncate">John Doe</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <Activity className="w-3 h-3 text-emerald-500" />
            <span className="text-[10px] text-slate-400 font-medium">Demo Simulator</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

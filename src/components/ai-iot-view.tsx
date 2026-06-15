"use client";

import React, { useState, useMemo } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { 
  Cpu, 
  Terminal, 
  Eye, 
  Activity, 
  TrendingUp, 
  Radio, 
  ArrowRight,
  RefreshCw,
  Play
} from "lucide-react";

export default function AiIotView() {
  const { listings, logs, triggerANPRGateScan, triggerSensorToggle, systemMetrics } = useMarketplace();

  // ANPR Plate Input State
  const [anprPlate, setAnprPlate] = useState("");

  // Gather all spots across all verified listings for the IoT sensor override map
  const allSpots = useMemo(() => {
    const spotsList: Array<{ listingId: string; listingTitle: string; spot: any }> = [];
    listings
      .filter(l => l.verificationStatus === "verified")
      .forEach(l => {
        l.spots.forEach(s => {
          spotsList.push({
            listingId: l.id,
            listingTitle: l.title,
            spot: s
          });
        });
      });
    return spotsList;
  }, [listings]);

  // Handle ANPR simulation trigger
  const handleAnprScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!anprPlate.trim()) return;
    triggerANPRGateScan(anprPlate);
    setAnprPlate("");
  };

  // Pre-fill quick plate suggestions
  const plateSuggestions = [
    "MH-01-BY-1920", // Matches seed Sharma occupied
    "MH-02-FE-4491", // Matches seed Jio Tower occupied
    "MH-43-AK-9999"  // Matches seed Greenwood school occupied
  ];

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white font-heading">
          AI & IoT Simulation Suite
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Monitor automatic license plate recognition (ANPR), toggle ground loop IoT sensors manually, and review dynamic pricing forecasting.
        </p>
      </div>

      {/* Top Section: ANPR Scanner & Live Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: ANPR Camera Scanner (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
              <Eye className="w-4 h-4 text-indigo-400" />
              Simulated ANPR Gate Scanner (Camera #3)
            </h3>
            <p className="text-slate-400 text-xs mb-4">
              Enter a plate number to simulate vehicle entry detection. The AI checks reservation logs and updates the barrier.
            </p>

            {/* Visual plate scan outline */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center h-28 relative overflow-hidden mb-4 border-dashed">
              <div className="absolute top-0 bottom-0 left-0 right-0 border-2 border-indigo-500/20 pointer-events-none rounded-xl" />
              {/* Laser scanning line */}
              <div className="absolute left-0 right-0 h-0.5 bg-indigo-500/60 shadow-[0_0_10px_#6366f1] animate-bounce top-1/2" />
              
              <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest absolute top-2">
                OPTICAL READ ZONE
              </span>
              
              <span className="text-2xl font-mono uppercase font-black tracking-widest text-slate-200 border-2 border-slate-800 px-4 py-1.5 bg-slate-900 rounded-md">
                {anprPlate || "SCANNING..."}
              </span>
            </div>

            <form onSubmit={handleAnprScan} className="flex gap-2">
              <input
                type="text"
                required
                placeholder="e.g. MH-01-AB-1234"
                value={anprPlate}
                onChange={(e) => setAnprPlate(e.target.value)}
                className="bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl py-2.5 px-3.5 text-xs text-white uppercase font-mono flex-1"
              />
              <button
                type="submit"
                className="btn btn-primary text-xs font-bold px-4"
              >
                Scan Plate
              </button>
            </form>
          </div>

          {/* Quick Click Suggestions */}
          <div className="mt-4 pt-4 border-t border-slate-800/60">
            <span className="text-[10px] text-slate-500 font-bold uppercase block mb-2">Simulate Plate Scans:</span>
            <div className="flex flex-wrap gap-2">
              {plateSuggestions.map(plate => (
                <button
                  key={plate}
                  onClick={() => triggerANPRGateScan(plate)}
                  className="bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:text-indigo-400 transition-colors text-[10px] font-mono font-bold text-slate-400 px-2.5 py-1.5 rounded-lg flex items-center gap-1"
                >
                  <Play className="w-2.5 h-2.5 fill-current" />
                  {plate}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Live System Terminal (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              Live Server Terminal Logs
            </h3>
            <span className="text-[10px] font-bold text-slate-500 bg-slate-950 px-2.5 py-1 rounded-full border border-slate-800 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              NODE_ACTIVE
            </span>
          </div>

          <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 font-mono text-xs h-48 overflow-y-auto flex flex-col gap-2 shadow-inner">
            {logs.map(log => {
              const textColors = 
                log.type === "success" 
                  ? "text-emerald-400" 
                  : log.type === "warning" 
                    ? "text-amber-400" 
                    : log.type === "danger" 
                      ? "text-rose-400" 
                      : "text-sky-400";
              
              return (
                <div key={log.id} className="leading-relaxed border-b border-slate-900/40 pb-1 flex items-start gap-1">
                  <span className="text-slate-600 flex-shrink-0">[{log.timestamp}]</span>
                  <span className={`font-bold uppercase text-[10px] flex-shrink-0 px-1 py-0.25 rounded bg-slate-900/80 border border-slate-800 ${textColors}`}>
                    {log.source}
                  </span>
                  <span className="text-slate-300 ml-1">{log.message}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Bottom Section: Mock IoT Device Override & Demand Forecasting */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Mock IoT Device Override Panel (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Radio className="w-4 h-4 text-indigo-400" />
              Mock IoT Device Control Panel
            </h3>
            <span className="text-[10px] text-slate-500 font-semibold">Click Slot to Toggle Occupancy</span>
          </div>
          <p className="text-slate-400 text-xs mb-6">
            Click on any individual slot below to manually simulate ground-loop sensor weight triggers. Watch the Dynamic Pricing calculations respond.
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {allSpots.map(({ listingId, listingTitle, spot }) => {
              const isOccupied = spot.status === "occupied";
              const isReserved = spot.status === "reserved";
              const isAvailable = spot.status === "available";

              return (
                <button
                  key={spot.id}
                  onClick={() => triggerSensorToggle(listingId, spot.id)}
                  disabled={isReserved}
                  title={`Toggle sensor at ${listingTitle}`}
                  className={`flex flex-col items-center justify-between p-2.5 rounded-xl border text-center transition-all min-h-[70px] ${
                    isReserved 
                      ? "border-amber-500/20 bg-amber-500/5 text-amber-500/50 cursor-not-allowed"
                      : isOccupied 
                        ? "border-rose-500/30 bg-rose-500/10 hover:border-rose-500/60 text-rose-400" 
                        : "border-slate-800 bg-slate-950/30 hover:border-emerald-500/40 hover:bg-emerald-500/5 text-slate-500 hover:text-emerald-400"
                  }`}
                >
                  <span className="text-[9px] font-bold tracking-wider truncate max-w-full">
                    {spot.label}
                  </span>
                  
                  <span className="text-[8px] text-slate-600 block truncate max-w-full">
                    {listingTitle.split(" ")[0]}
                  </span>
                  
                  <div className={`w-2 h-2 rounded-full mt-1.5 ${
                    isReserved ? "bg-amber-500 animate-pulse" : isOccupied ? "bg-rose-500" : "bg-emerald-500"
                  }`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Demand Forecasting Graph (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              Dynamic Price Demand Forecast
            </h3>
            <span className="text-xs text-indigo-400 font-semibold">BKC & Stadium Zones</span>
          </div>
          <p className="text-slate-400 text-xs mb-6">
            Predictive hourly demand curves. Prices surge dynamically when demand exceeds 70% threshold capacity.
          </p>

          {/* SVG line graph showing demand curve */}
          <div className="relative h-40 bg-slate-950 rounded-xl border border-slate-800 p-2 overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
              {/* Threshold line */}
              <line x1="0" y1="30" x2="200" y2="30" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
              <text x="5" y="26" fill="#f43f5e" fontSize="5" fontWeight="700">70% SURGE LIMIT</text>

              {/* Grid Lines */}
              <line x1="50" y1="0" x2="50" y2="100" stroke="#1e293b" strokeWidth="0.5" />
              <line x1="100" y1="0" x2="100" y2="100" stroke="#1e293b" strokeWidth="0.5" />
              <line x1="150" y1="0" x2="150" y2="100" stroke="#1e293b" strokeWidth="0.5" />

              {/* Demand curve path */}
              <path
                d={
                  systemMetrics.eventSurgeActive
                    ? "M 0,90 Q 50,85 80,10 T 130,20 Q 170,80 200,90" // event high peak
                    : "M 0,85 Q 50,75 100,50 T 150,70 Q 180,80 200,85" // normal smooth peak
                }
                fill="none"
                stroke="#6366f1"
                strokeWidth="2.5"
                className="transition-all duration-1000"
              />
            </svg>

            {/* Graph coordinates indicators */}
            <div className="absolute bottom-2 left-2 right-2 flex justify-between text-[8px] text-slate-500 font-bold">
              <span>08:00 AM</span>
              <span>12:00 PM</span>
              <span>04:00 PM</span>
              <span>08:00 PM</span>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-[10.5px] text-slate-400 mt-4 flex items-center justify-between">
            <span>Dynamic Mode: <strong>Pricing Recs Active</strong></span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Optimal Rates Calculated
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

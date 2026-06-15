"use client";

import React, { useEffect, useState } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { EventConfig, Listing } from "../types";
import { 
  Sparkles, 
  Play, 
  Square, 
  MapPin, 
  Zap, 
  Coins, 
  AlertTriangle, 
  Trophy, 
  Music, 
  Calendar,
  Layers,
  ArrowRight
} from "lucide-react";

export default function EventView() {
  const { events, listings, toggleEvent, systemMetrics } = useMarketplace();

  // Simulated live event tracker
  const [landownerRevenue, setLandownerRevenue] = useState(0);

  // We find which event is active
  const activeEvent = events.find(e => e.active);

  // Calculate earnings by temporary landowners specifically
  const tempListings = listings.filter(l => l.isTemporaryEventListing);

  // Simulate landowner payouts ticking upwards when event is active
  useEffect(() => {
    let interval: any;
    if (activeEvent) {
      interval = setInterval(() => {
        setLandownerRevenue(prev => {
          // Dynamic increase based on surge factor and occupied temp spots
          const occupiedCount = tempListings.reduce(
            (sum, l) => sum + l.spots.filter(s => s.status === "occupied").length,
            0
          );
          const incremental = occupiedCount * (activeEvent.surgeFactor * 4) + Math.random() * 15;
          return prev + Math.round(incremental);
        });
      }, 3000);
    } else {
      setLandownerRevenue(0);
    }

    return () => clearInterval(interval);
  }, [activeEvent, tempListings]);

  return (
    <div className="flex flex-col gap-8 animate-fade-in pb-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white font-heading">
          Event Parking & Surge Simulator
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Simulate city events. See how the marketplace adapts, coordinates pricing, and enables nearby landowners to temporarily list assets.
        </p>
      </div>

      {/* Flagship Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {events.map((evt) => {
          const isActive = evt.active;
          const iconTheme = 
            evt.type === "cricket" 
              ? "bg-rose-500/10 text-rose-400" 
              : evt.type === "concert" 
                ? "bg-purple-500/10 text-purple-400" 
                : evt.type === "festival" 
                  ? "bg-amber-500/10 text-amber-400" 
                  : "bg-sky-500/10 text-sky-400";

          return (
            <div 
              key={evt.id} 
              className={`bg-slate-900 border rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
                isActive 
                  ? "border-amber-500 shadow-[0_8px_30px_rgba(245,158,11,0.15)] ring-1 ring-amber-500/30 scale-[1.02]" 
                  : "border-slate-800"
              }`}
            >
              {isActive && (
                <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 text-[9px] font-black uppercase px-3.5 py-1 rounded-bl-xl tracking-wider animate-pulse">
                  SURGING LIVE
                </div>
              )}
              
              <div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold mb-4 ${iconTheme}`}>
                  {evt.icon}
                </div>
                
                <h3 className="text-lg font-bold text-white mb-1">{evt.title}</h3>
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mb-3">
                  {evt.venue}
                </span>
                
                <p className="text-slate-400 text-xs leading-relaxed mb-6">
                  {evt.description}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Demand Spike</span>
                    <span className="text-sm font-bold text-white">+{evt.baseDemand}%</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] text-slate-500 font-bold uppercase">Surge Factor</span>
                    <span className="text-sm font-bold text-amber-400 flex items-center gap-0.5 justify-end">
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      {evt.surgeFactor}x
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleEvent(evt.id)}
                  disabled={!!activeEvent && !isActive}
                  className={`btn w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive 
                      ? "btn-secondary border-amber-500/30 text-amber-400" 
                      : activeEvent 
                        ? "bg-slate-800/30 text-slate-600 cursor-not-allowed border-transparent"
                        : "btn-primary"
                  }`}
                >
                  {isActive ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      End Simulation
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Start Simulation
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Simulator Dynamics Dashboard */}
      {activeEvent && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          
          {/* Left panel: Landowner Monetization Stats (2 cols) */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 fill-current" />
              Temporary Landowner Earnings Ledger
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Temporary Land Listings Active</span>
                <span className="text-2xl font-black text-white mt-1 block">
                  {tempListings.length} Yards / Driveways
                </span>
                <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">Fully Verified & On-Map</span>
              </div>

              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center">
                <span className="text-[10px] text-slate-400 font-bold uppercase block">Simulated Partner Payouts</span>
                <span className="text-2xl font-black text-amber-400 mt-1 block">
                  ₹{landownerRevenue.toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-slate-500 mt-1 block animate-pulse">Accruing in real-time...</span>
              </div>
            </div>

            {/* List of active event listings and their status */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Active Temporary Event Listings:
              </span>
              
              {tempListings.map(listing => {
                const occupied = listing.spots.filter(s => s.status === "occupied").length;
                const total = listing.spots.length;
                const revenue = occupied * listing.currentPricePerHour * 2.5; // estimated dynamic booking
                
                return (
                  <div key={listing.id} className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                        {listing.title}
                        <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-bold">
                          ₹{listing.currentPricePerHour}/hr
                        </span>
                      </h4>
                      <p className="text-slate-500 text-xs mt-1">{listing.address}</p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Occupancy</span>
                        <span className="text-xs font-semibold text-slate-300">
                          {occupied} of {total} slots filled
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Accrued Revenue</span>
                        <span className="text-xs font-bold text-emerald-400">
                          ₹{Math.round(revenue)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right panel: Simulation Console / Info log */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-white mb-2">Simulated Surge Impact</h3>
              <p className="text-slate-400 text-xs mb-6">
                Active event triggers dynamic pricing algorithms to adjust rates globally across the city.
              </p>

              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-xs">
                  <span className="text-slate-400 font-semibold">Base City Demand:</span>
                  <span className="font-bold text-white">Normal (1.0x)</span>
                </div>
                
                <div className="flex justify-between items-center bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-xs">
                  <span className="text-slate-400 font-semibold">Event Target Zone:</span>
                  <span className="font-bold text-amber-400">{activeEvent.venue.split(",")[0]}</span>
                </div>

                <div className="flex justify-between items-center bg-slate-950/80 border border-slate-800 rounded-xl p-3 text-xs">
                  <span className="text-slate-400 font-semibold">Active Surge Price Lift:</span>
                  <span className="font-bold text-rose-400">+{Math.round((activeEvent.surgeFactor - 1) * 100)}% Price Surge</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-[11px] text-slate-400 mt-6">
              <span className="font-semibold text-white block mb-1">How landowners benefit:</span>
              During high-demand matches/concerts, local schools, hotels, and residents list unused ground plots temporarily. Drivers pay high dynamic prices due to lack of space, monetizing local assets without long-term contracts.
            </div>
          </div>

        </div>
      )}

      {/* Simulator explanation panel if no active event */}
      {!activeEvent && (
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-8 text-center max-w-2xl mx-auto">
          <Sparkles className="w-10 h-10 text-indigo-400 mx-auto mb-4" />
          <h2 className="text-lg font-bold text-white mb-2">Ready to Trigger a Simulated Event?</h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Click <strong>"Start Simulation"</strong> on one of the cards above (e.g. Cricket Match) to see how dynamic price curves shift, slots fill up, and nearby landowners monetize vacant land in real-time.
          </p>
          <div className="inline-flex items-center gap-2 text-indigo-400 text-xs font-semibold hover:underline cursor-pointer">
            <span>Learn about the dynamic pricing formulas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      )}

    </div>
  );
}

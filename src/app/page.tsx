"use client";

import React, { useState } from "react";
import { MarketplaceProvider, useMarketplace } from "../context/MarketplaceContext";
import Sidebar from "../components/sidebar";
import DriverView from "../components/driver-view";
import OwnerView from "../components/owner-view";
import EventView from "../components/event-view";
import AdminView from "../components/admin-view";
import AiIotView from "../components/ai-iot-view";
import { Menu, X, Info } from "lucide-react";

function MainAppContent() {
  const { currentView } = useMarketplace();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Switch between views dynamically
  const renderActiveView = () => {
    switch (currentView) {
      case "driver":
        return <DriverView />;
      case "owner":
        return <OwnerView />;
      case "event":
        return <EventView />;
      case "admin":
        return <AdminView />;
      case "ai-iot":
        return <AiIotView />;
      default:
        return <DriverView />;
    }
  };

  return (
    <div className="flex w-full h-screen overflow-hidden bg-slate-950 text-slate-100 font-sans">
      
      {/* Sidebar Navigation Drawer */}
      {/* Desktop (Always visible) */}
      <div className="hidden lg:block h-full">
        <Sidebar />
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={`fixed inset-y-0 left-0 w-72 bg-slate-900 border-r border-slate-800 z-50 transform transition-transform duration-300 lg:hidden ${
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="absolute top-4 right-4 lg:hidden">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800 border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <Sidebar />
      </div>

      {/* Right Content Canvas */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top Header bar for Mobile controls and global summary */}
        <header className="h-16 border-b border-slate-800 bg-slate-900/40 backdrop-blur-md px-6 flex items-center justify-between z-10 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800/60 border border-slate-700/50"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 bg-slate-950 px-3.5 py-1.5 rounded-full border border-slate-800/80">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
              <span>Simulator Environment: <strong>Interactive Sandbox</strong></span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick description badge */}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 bg-indigo-600/10 border border-indigo-500/20 px-3 py-1.5 rounded-xl">
              <Info className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">ParkLot Unused Land Marketplace</span>
              <span className="sm:hidden">ParkLot</span>
            </div>
          </div>
        </header>

        {/* Dynamic View Panel Container */}
        <main className="flex-1 overflow-y-auto px-6 py-8 md:px-10">
          <div className="max-w-7xl mx-auto">
            {renderActiveView()}
          </div>
        </main>

      </div>
    </div>
  );
}

export default function Home() {
  return (
    <MarketplaceProvider>
      <MainAppContent />
    </MarketplaceProvider>
  );
}

"use client";

import React, { useState, useMemo } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { Listing, Spot, VehicleType, EVChargerSpeed } from "../types";
import { 
  Search, 
  Filter, 
  MapPin, 
  Zap, 
  Navigation, 
  Car, 
  Smartphone, 
  Clock, 
  Calendar, 
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Coins
} from "lucide-react";

export default function DriverView() {
  const { listings, bookSpot, systemMetrics } = useMarketplace();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [vehicleFilter, setVehicleFilter] = useState<VehicleType | "all">("all");
  const [evChargerFilter, setEvChargerFilter] = useState<EVChargerSpeed | "all">("all");
  const [selectedListingId, setSelectedListingId] = useState<string>(listings[0]?.id || "");
  
  // Booking Form State
  const [bookingSpot, setBookingSpot] = useState<Spot | null>(null);
  const [bookingPlate, setBookingPlate] = useState("");
  const [bookingHours, setBookingHours] = useState(2);
  const [successBooking, setSuccessBooking] = useState<any>(null);

  // Navigation simulation state
  const [isNavigating, setIsNavigating] = useState(false);
  const [navCompleted, setNavCompleted] = useState(false);
  const [carPosition, setCarPosition] = useState({ x: 0, y: 0 });

  // Currently selected listing
  const selectedListing = useMemo(() => {
    return listings.find(l => l.id === selectedListingId) || listings[0];
  }, [listings, selectedListingId]);

  // Filter listings
  const filteredListings = useMemo(() => {
    return listings.filter(l => {
      // Must be verified
      if (l.verificationStatus !== "verified") return false;

      // Text query search
      const matchesSearch = 
        l.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        l.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.type.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!matchesSearch) return false;

      // Vehicle type filter
      if (vehicleFilter !== "all") {
        const hasMatchingSpot = l.spots.some(s => s.type === vehicleFilter);
        if (!hasMatchingSpot) return false;
      }

      // EV Charging filter
      if (evChargerFilter !== "all") {
        if (!l.evChargingAvailable) return false;
        if (l.evChargerSpeed !== evChargerFilter) return false;
      }

      return true;
    });
  }, [listings, searchQuery, vehicleFilter, evChargerFilter]);

  // Handle slot reservation
  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedListing || !bookingSpot || !bookingPlate) return;

    const booking = bookSpot(
      selectedListing.id,
      bookingSpot.id,
      bookingSpot.type,
      bookingPlate,
      bookingHours
    );

    if (booking) {
      setSuccessBooking(booking);
      setBookingSpot(null);
    }
  };

  // Run navigation simulation
  const startNavigation = () => {
    setIsNavigating(true);
    setNavCompleted(false);
    
    // We animate navigation along a simulated coordinate route to the selected listing
    const startX = 50; // default entry coordinate on left
    const startY = 300;
    const endX = selectedListing.coords.x;
    const endY = selectedListing.coords.y;
    
    let step = 0;
    const totalSteps = 50;
    
    const interval = setInterval(() => {
      step++;
      const ratio = step / totalSteps;
      
      // Calculate coordinates along a curved road path (simulated S-curve)
      const currentX = startX + (endX - startX) * ratio;
      const currentY = startY + (endY - startY) * ratio + Math.sin(ratio * Math.PI) * 40;
      
      setCarPosition({ x: currentX, y: currentY });
      
      if (step >= totalSteps) {
        clearInterval(interval);
        setIsNavigating(false);
        setNavCompleted(true);
      }
    }, 40);
  };

  const resetSimulation = () => {
    setSuccessBooking(null);
    setNavCompleted(false);
    setBookingPlate("");
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-heading">
            Unused Land & Parking Discovery
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Book vacant spaces and private driveways, optimized with AI pricing and live IoT sensors.
          </p>
        </div>
        
        {/* Dynamic global surge alert */}
        {systemMetrics.eventSurgeActive && (
          <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-xl px-4 py-2.5 text-amber-400 text-xs font-semibold animate-pulse">
            <Zap className="w-4 h-4 fill-current" />
            <span>High-Demand Surge Active Nearby Stadium Area</span>
          </div>
        )}
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Filter and Property Lists (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          
          {/* Filters Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search areas, landmarks, or addresses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 transition-all duration-200"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {/* Vehicle Select */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vehicle Type</label>
                <div className="flex rounded-xl bg-slate-950 border border-slate-800 p-1">
                  {(["all", "car", "bike", "ev"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setVehicleFilter(type)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wide transition-all ${
                        vehicleFilter === type 
                          ? "bg-indigo-600 text-white shadow-md" 
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* EV Speed Select */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">EV Charging</label>
                <select
                  value={evChargerFilter}
                  onChange={(e) => setEvChargerFilter(e.target.value as any)}
                  className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-xl p-2.5 font-medium outline-none focus:border-indigo-500"
                >
                  <option value="all">Any Speed</option>
                  <option value="slow">Slow Charger</option>
                  <option value="fast">⚡ Fast Charger</option>
                </select>
              </div>
            </div>
          </div>

          {/* Listings List */}
          <div className="flex flex-col gap-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredListings.length === 0 ? (
              <div className="bg-slate-900/50 border border-slate-800 border-dashed rounded-2xl p-8 text-center text-slate-500 text-sm">
                No active parking lots match your filter criteria.
              </div>
            ) : (
              filteredListings.map((listing) => {
                const isSelected = selectedListingId === listing.id;
                const totalAvailable = listing.spots.filter(s => s.status === "available").length;
                
                return (
                  <div
                    key={listing.id}
                    onClick={() => {
                      setSelectedListingId(listing.id);
                      setSuccessBooking(null);
                      setNavCompleted(false);
                    }}
                    className={`bg-slate-900 border rounded-2xl p-4 cursor-pointer transition-all duration-200 flex gap-4 hover:border-slate-700/60 ${
                      isSelected 
                        ? "border-indigo-500 ring-1 ring-indigo-500/20 bg-indigo-950/5" 
                        : "border-slate-800"
                    }`}
                  >
                    <img
                      src={listing.imageUrl}
                      alt={listing.title}
                      className="w-20 h-20 rounded-xl object-cover border border-slate-800 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-1">
                          <h3 className="font-bold text-white text-sm truncate leading-tight group-hover:text-indigo-400">
                            {listing.title}
                          </h3>
                          <span className="text-xs font-bold text-emerald-400 whitespace-nowrap bg-emerald-500/10 border border-emerald-500/10 rounded px-1.5 py-0.5">
                            ₹{listing.currentPricePerHour}/hr
                          </span>
                        </div>
                        
                        <p className="text-slate-400 text-xs truncate mt-1 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-500 flex-shrink-0" />
                          <span>{listing.address}</span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${
                          totalAvailable > 0 ? "text-emerald-400" : "text-rose-400"
                        }`}>
                          {totalAvailable} of {listing.totalSpots} spots left
                        </span>
                        
                        <div className="flex items-center gap-2">
                          {listing.evChargingAvailable && (
                            <span className="text-[10px] bg-sky-500/10 text-sky-400 border border-sky-500/20 font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                              <Zap className="w-2.5 h-2.5 fill-current" />
                              {listing.evChargerSpeed.toUpperCase()}
                            </span>
                          )}
                          
                          {listing.surgeMultiplier > 1 && (
                            <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 animate-pulse">
                              🔥 {listing.surgeMultiplier}x
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Map Canvas & Spot Inspector (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Vector Map Canvas */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden relative shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
            <div className="p-4 border-b border-slate-800 bg-slate-950/40 flex justify-between items-center">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Live Map View (Churchgate District)
              </span>
              <span className="text-[10px] text-slate-500 font-medium">Click Map Pin to Switch Listings</span>
            </div>

            <div className="relative h-[320px] bg-slate-950">
              <svg className="w-full h-full" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
                {/* Streets Grid */}
                <path d="M 50,300 L 750,300" stroke="#1e293b" strokeWidth="24" strokeLinecap="round" fill="none" />
                <path d="M 50,300 L 750,300" stroke="#0f172a" strokeWidth="18" strokeLinecap="round" fill="none" />
                
                <path d="M 400,50 L 400,450" stroke="#1e293b" strokeWidth="24" strokeLinecap="round" fill="none" />
                <path d="M 400,50 L 400,450" stroke="#0f172a" strokeWidth="18" strokeLinecap="round" fill="none" />

                <path d="M 150,50 L 150,450" stroke="#1e293b" strokeWidth="16" strokeLinecap="round" fill="none" />
                <path d="M 150,50 L 150,450" stroke="#0f172a" strokeWidth="12" strokeLinecap="round" fill="none" />

                {/* Street Labels */}
                <text x="280" y="290" fill="#475569" fontSize="10" fontWeight="700" letterSpacing="1">BANDRA PROMENADE</text>
                <text x="415" y="100" fill="#475569" fontSize="10" fontWeight="700" letterSpacing="1" transform="rotate(90, 415, 100)">STADIUM BOULEVARD</text>

                {/* Draw Route Navigation Path if simulating */}
                {successBooking && (
                  <path
                    id="navPath"
                    d={`M 50,300 Q 150,300 250,300 T ${selectedListing?.coords.x} ${selectedListing?.coords.y}`}
                    className="navigation-path"
                  />
                )}

                {/* Render Listing Pins */}
                {listings.filter(l => l.verificationStatus === "verified").map((lst) => {
                  const isActive = selectedListingId === lst.id;
                  const available = lst.spots.filter(s => s.status === "available").length;
                  return (
                    <g
                      key={lst.id}
                      onClick={() => {
                        setSelectedListingId(lst.id);
                        setSuccessBooking(null);
                        setNavCompleted(false);
                      }}
                      className="cursor-pointer group"
                      transform={`translate(${lst.coords.x - 12}, ${lst.coords.y - 24})`}
                    >
                      {/* Glow ring */}
                      <circle
                        cx="12"
                        cy="12"
                        r={isActive ? "18" : "12"}
                        className={`transition-all ${
                          isActive 
                            ? "fill-indigo-500/10 stroke-indigo-500/40 stroke-2" 
                            : "fill-transparent stroke-transparent group-hover:fill-slate-800/30"
                        }`}
                      />
                      {/* Pin */}
                      <path
                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                        fill={isActive ? "#6366f1" : available > 0 ? "#10b981" : "#ef4444"}
                        className="transition-colors duration-200"
                      />
                      {/* Mini price overlay */}
                      <rect x="-10" y="-18" width="44" height="15" rx="3" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                      <text x="12" y="-9" fill="#fff" fontSize="8" fontWeight="800" textAnchor="middle">
                        ₹{lst.currentPricePerHour}
                      </text>
                    </g>
                  );
                })}

                {/* Animated Navigation Car */}
                {isNavigating && (
                  <circle
                    cx={carPosition.x}
                    cy={carPosition.y}
                    r="8"
                    fill="#818cf8"
                    stroke="#fff"
                    strokeWidth="2"
                    className="shadow-md"
                  />
                )}
              </svg>

              {/* Navigation Overlay Card */}
              {successBooking && (
                <div className="absolute bottom-4 left-4 bg-slate-900/90 border border-slate-800 rounded-xl p-3 flex items-center gap-3 backdrop-blur-md max-w-sm">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm">
                    {successBooking.spotLabel}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">NAV DIRECTIONS</p>
                    <p className="text-xs font-semibold text-white truncate">Slot {successBooking.spotLabel} • Gate A Access</p>
                  </div>
                  
                  {!isNavigating && !navCompleted && (
                    <button
                      onClick={startNavigation}
                      className="btn btn-primary px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 flex-shrink-0"
                    >
                      <Navigation className="w-3 h-3 fill-current" />
                      Navigate
                    </button>
                  )}
                  
                  {isNavigating && (
                    <span className="text-xs font-semibold text-indigo-400 animate-pulse flex items-center gap-1.5 flex-shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping" />
                      Routing...
                    </span>
                  )}

                  {navCompleted && (
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 flex-shrink-0">
                      <CheckCircle className="w-4 h-4" />
                      Arrived
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Slot Selector & Reservation Suite */}
          {selectedListing && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-4 mb-4 gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded uppercase tracking-wider">
                      {selectedListing.type}
                    </span>
                    {selectedListing.isTemporaryEventListing && (
                      <span className="text-xs text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded uppercase tracking-wider animate-pulse">
                        Event Spot
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-white mt-1">{selectedListing.title}</h2>
                  <p className="text-slate-400 text-xs mt-0.5">{selectedListing.address}</p>
                </div>
                
                <div className="text-right">
                  <span className="text-2xl font-black text-indigo-400">₹{selectedListing.currentPricePerHour}</span>
                  <span className="text-slate-500 text-xs block">/ hour</span>
                </div>
              </div>

              {/* Slot grid visualization */}
              <div className="mb-6">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Select an Available Parking Slot:
                </h3>
                
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                  {selectedListing.spots.map((spot) => {
                    const isAvailable = spot.status === "available";
                    const isSelected = bookingSpot?.id === spot.id;
                    
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => {
                          setBookingSpot(spot);
                          setSuccessBooking(null);
                        }}
                        className={`flex flex-col items-center justify-between p-3 rounded-xl border text-center transition-all min-h-[75px] relative ${
                          isSelected
                            ? "border-indigo-500 bg-indigo-500/15 shadow-[0_0_15px_rgba(99,102,241,0.25)] text-white scale-105"
                            : isAvailable
                              ? "border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 hover:border-emerald-500/40 text-emerald-400 cursor-pointer"
                              : spot.status === "reserved"
                                ? "border-amber-500/20 bg-amber-500/5 text-amber-500/60 cursor-not-allowed"
                                : "border-slate-800 bg-slate-950/40 text-slate-600 cursor-not-allowed"
                        }`}
                      >
                        <span className="text-[10px] font-bold tracking-wider">{spot.label}</span>
                        <div className="my-1.5">
                          {spot.type === "ev" ? (
                            <Zap className={`w-4 h-4 ${isSelected ? "text-indigo-400 animate-pulse" : "text-sky-400"}`} />
                          ) : spot.type === "bike" ? (
                            <span className="text-[11px] font-extrabold uppercase tracking-wide">Bike</span>
                          ) : (
                            <Car className={`w-4 h-4 ${isSelected ? "text-indigo-400" : "text-slate-400"}`} />
                          )}
                        </div>
                        <span className="text-[9px] font-bold uppercase tracking-wider">
                          {spot.status}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Booking Input Dialog */}
              {bookingSpot && (
                <form onSubmit={handleConfirmBooking} className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col gap-4 animate-fade-in">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800/60">
                    <span className="text-xs font-bold text-slate-300">
                      RESERVING SLOT <span className="text-indigo-400 font-extrabold">{bookingSpot.label}</span> ({bookingSpot.type.toUpperCase()})
                    </span>
                    <button
                      type="button"
                      onClick={() => setBookingSpot(null)}
                      className="text-slate-500 hover:text-slate-300 text-xs font-bold"
                    >
                      Cancel
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">License Plate Number</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. MH-01-AB-1234"
                        value={bookingPlate}
                        onChange={(e) => setBookingPlate(e.target.value)}
                        className="bg-slate-900 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-lg py-2.5 px-3 text-sm text-white"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Duration (Hours)</label>
                      <div className="flex items-center">
                        <input
                          type="number"
                          min="1"
                          max="24"
                          required
                          value={bookingHours}
                          onChange={(e) => setBookingHours(Math.max(1, Number(e.target.value)))}
                          className="bg-slate-900 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-l-lg py-2.5 px-3 text-sm text-white w-20 text-center"
                        />
                        <span className="bg-slate-800 border-t border-b border-r border-slate-800 text-slate-400 text-xs font-semibold px-3 py-2.5 rounded-r-lg flex-1">
                          Total: ₹{selectedListing.currentPricePerHour * bookingHours}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-full py-2.5 rounded-xl text-xs font-bold"
                  >
                    Confirm & Reserve Now
                  </button>
                </form>
              )}

              {/* Booking Success Indicator */}
              {successBooking && (
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex gap-3 animate-fade-in">
                  <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-grow">
                    <h4 className="text-sm font-bold text-white leading-tight">Reservation Confirmed!</h4>
                    <p className="text-slate-400 text-xs mt-1">
                      Slot <span className="text-white font-semibold">{successBooking.spotLabel}</span> at {selectedListing.title} is locked for vehicle <span className="text-white font-semibold">{successBooking.vehiclePlate}</span>.
                    </p>
                    <div className="flex gap-4 mt-3 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-500" /> {successBooking.totalHours} Hours</span>
                      <span className="flex items-center gap-1"><Coins className="w-3.5 h-3.5 text-slate-500" /> ₹{successBooking.totalAmount} Total paid</span>
                    </div>
                  </div>
                  <button
                    onClick={resetSimulation}
                    className="text-slate-500 hover:text-slate-300 text-xs font-bold self-start"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

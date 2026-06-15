"use client";

import React, { useState, useMemo } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { PropertyType, EVChargerSpeed } from "../types";
import { 
  Building, 
  Plus, 
  Calendar, 
  TrendingUp, 
  Percent, 
  HelpCircle, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  BadgeAlert,
  Zap
} from "lucide-react";

export default function OwnerView() {
  const { listings, onboardProperty, verifyProperty } = useMarketplace();

  // Onboarding Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formOwner, setFormOwner] = useState("John Doe");
  const [formOwnerType, setFormOwnerType] = useState("Individual");
  const [formType, setFormType] = useState<PropertyType>("Vacant Land");
  const [formAddress, setFormAddress] = useState("");
  const [formSpots, setFormSpots] = useState(8);
  const [formPrice, setFormPrice] = useState(60);
  const [formEvCharge, setFormEvCharge] = useState(false);
  const [formEvSpeed, setFormEvSpeed] = useState<EVChargerSpeed>("none");
  const [formHours, setFormHours] = useState("24/7");
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  // Earnings Calculator State
  const [calcSpots, setCalcSpots] = useState(10);
  const [calcOccupancy, setCalcOccupancy] = useState(65); // percentage
  const [calcTier, setCalcTier] = useState<"premium" | "mid" | "basic">("mid");

  // Filter listings belonging to John Doe (the demo owner) + a few defaults
  const ownerListings = useMemo(() => {
    return listings.filter(l => l.ownerName === "John Doe" || l.ownerName === "Rajesh Sharma");
  }, [listings]);

  // Aggregate stats
  const totalRevenue = useMemo(() => {
    // representational owner stats
    return ownerListings.reduce((sum, l) => sum + (l.ownerVerified ? l.spots.filter(s => s.status === "occupied").length * l.currentPricePerHour * 3 : 0), 0) + 12450;
  }, [ownerListings]);

  const avgOccupancy = useMemo(() => {
    const activeLots = ownerListings.filter(l => l.verificationStatus === "verified");
    if (activeLots.length === 0) return 0;
    const occupied = activeLots.reduce((sum, l) => sum + l.spots.filter(s => s.status === "occupied").length, 0);
    const total = activeLots.reduce((sum, l) => sum + l.spots.length, 0);
    return Math.round((occupied / total) * 100);
  }, [ownerListings]);

  // Calculator logic
  const calculatedMonthlyRevenue = useMemo(() => {
    const hourlyRate = calcTier === "premium" ? 100 : calcTier === "mid" ? 60 : 40;
    const spotsCount = calcSpots;
    const dailyHours = 10; // assuming 10 billable hours a day
    const occupancyRatio = calcOccupancy / 100;
    
    // Formula: Spots * HourlyRate * DailyHours * OccupancyRatio * 30 days
    const total = spotsCount * hourlyRate * dailyHours * occupancyRatio * 30;
    return Math.round(total);
  }, [calcSpots, calcOccupancy, calcTier]);

  // Handle document drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formAddress || !formPrice) return;

    onboardProperty({
      title: formTitle,
      ownerName: formOwner,
      ownerType: formOwnerType,
      type: formType,
      address: formAddress,
      totalSpots: Number(formSpots),
      basePricePerHour: Number(formPrice),
      evChargingAvailable: formEvCharge,
      evChargerSpeed: formEvCharge ? formEvSpeed : "none",
      operatingHours: formHours
    });

    // Reset Form
    setFormTitle("");
    setFormAddress("");
    setFormSpots(8);
    setFormPrice(60);
    setFormEvCharge(false);
    setFormEvSpeed("none");
    setUploadedFile(null);
    setShowAddForm(false);
  };

  return (
    <div className="flex flex-col gap-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-heading">
            Landowner & Partner Marketplace
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Monetize your yard, apartment garage, office slots, or commercial vacant plots during peak event hours.
          </p>
        </div>
        
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn btn-primary self-start sm:self-center flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Onboard New Property
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side Column: Onboarding Form or Active Listings (2 cols span) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {showAddForm ? (
            /* Onboarding Form */
            <div className="bg-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 to-sky-400" />
              
              <h2 className="text-xl font-bold text-white mb-4">Onboard Property Listing</h2>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Property Title / Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Empty Lot Opp Stadium Gate 2"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      className="bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl py-2.5 px-3.5 text-sm text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Property Type</label>
                    <select
                      value={formType}
                      onChange={(e) => setFormType(e.target.value as PropertyType)}
                      className="bg-slate-950 border border-slate-800 text-slate-300 text-sm rounded-xl p-2.5 outline-none focus:border-indigo-500"
                    >
                      <option value="Vacant Land">Vacant Land / Yard</option>
                      <option value="Residential">Residential Driveway</option>
                      <option value="Commercial">Commercial/Corporate Parking</option>
                      <option value="School">School/College Ground</option>
                      <option value="Hotel">Hotel Open Lot</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Exact Address</label>
                  <input
                    type="text"
                    required
                    placeholder="Provide details to guide drivers directly to the gate"
                    value={formAddress}
                    onChange={(e) => setFormAddress(e.target.value)}
                    className="bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl py-2.5 px-3.5 text-sm text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Number of Spots</label>
                    <input
                      type="number"
                      required
                      min="1"
                      max="100"
                      value={formSpots}
                      onChange={(e) => setFormSpots(Number(e.target.value))}
                      className="bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl py-2.5 px-3.5 text-sm text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Base Price per Hour (₹)</label>
                    <input
                      type="number"
                      required
                      min="10"
                      value={formPrice}
                      onChange={(e) => setFormPrice(Number(e.target.value))}
                      className="bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl py-2.5 px-3.5 text-sm text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Operating Hours</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 24/7 or Mon-Fri 9AM-6PM"
                      value={formHours}
                      onChange={(e) => setFormHours(e.target.value)}
                      className="bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl py-2.5 px-3.5 text-sm text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase">EV Charging Available</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">Allow electric vehicles to charge on site</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formEvCharge}
                        onChange={(e) => {
                          setFormEvCharge(e.target.checked);
                          if (e.target.checked) setFormEvSpeed("slow");
                          else setFormEvSpeed("none");
                        }}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:height-5 after:width-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>

                  {formEvCharge && (
                    <div className="flex flex-col gap-1.5 justify-center">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">EV Charger Tier</label>
                      <div className="flex rounded-xl bg-slate-950 border border-slate-800 p-1">
                        <button
                          type="button"
                          onClick={() => setFormEvSpeed("slow")}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                            formEvSpeed === "slow" ? "bg-indigo-600 text-white" : "text-slate-400"
                          }`}
                        >
                          Slow (AC)
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormEvSpeed("fast")}
                          className={`flex-1 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                            formEvSpeed === "fast" ? "bg-indigo-600 text-white" : "text-slate-400"
                          }`}
                        >
                          ⚡ Fast (DC)
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Upload Verification Document */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Deed/Rent Proof (Verification Document)</label>
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer ${
                      dragActive 
                        ? "border-indigo-500 bg-indigo-500/5" 
                        : uploadedFile 
                          ? "border-emerald-500/30 bg-emerald-500/5" 
                          : "border-slate-800 bg-slate-950"
                    }`}
                  >
                    {uploadedFile ? (
                      <div className="flex flex-col items-center gap-1 text-emerald-400 text-xs font-semibold">
                        <CheckCircle2 className="w-6 h-6" />
                        <span>File Attached: {uploadedFile}</span>
                      </div>
                    ) : (
                      <div className="text-slate-500 text-xs">
                        <p className="font-semibold text-slate-400">Drag & Drop property deed here</p>
                        <p className="text-[10px] text-slate-600 mt-1">Accepts PDF, JPG, PNG up to 5MB</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 mt-2">
                  <button
                    type="submit"
                    className="btn btn-primary flex-1 text-xs font-bold"
                  >
                    Onboard Space
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="btn btn-secondary text-xs font-bold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Listings Tracker Dashboard */
            <div className="flex flex-col gap-6">
              
              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Est. Monthly Earnings</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-2xl font-black text-white">₹{totalRevenue.toLocaleString("en-IN")}</span>
                    <span className="text-emerald-400 text-[10px] font-bold flex items-center"><ArrowUpRight className="w-3.5 h-3.5" /> +12.4%</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Live Occupancy</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-2xl font-black text-white">{avgOccupancy}%</span>
                    <span className="text-slate-500 text-[10px] font-medium">overall</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Listings</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-2xl font-black text-white">
                      {ownerListings.filter(l => l.verificationStatus === "verified").length}
                    </span>
                    <span className="text-slate-500 text-[10px] font-medium">/{ownerListings.length} total</span>
                  </div>
                </div>
              </div>

              {/* Owner Properties Table */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-base font-bold text-white mb-4">My Onboarded Spaces</h3>
                
                <div className="flex flex-col gap-3">
                  {ownerListings.length === 0 ? (
                    <p className="text-slate-500 text-sm text-center py-6">You have no onboarded listings yet. Click the button above to add one.</p>
                  ) : (
                    ownerListings.map((listing) => {
                      const occupied = listing.spots.filter(s => s.status === "occupied").length;
                      const total = listing.spots.length;
                      
                      return (
                        <div key={listing.id} className="border border-slate-800 bg-slate-950/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-white text-sm">{listing.title}</h4>
                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                                listing.verificationStatus === "verified"
                                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                  : listing.verificationStatus === "pending"
                                    ? "bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse"
                                    : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                              }`}>
                                {listing.verificationStatus.toUpperCase()}
                              </span>
                            </div>
                            <p className="text-slate-500 text-xs mt-1">{listing.address}</p>
                          </div>

                          <div className="flex items-center gap-6 self-end sm:self-center">
                            <div className="text-right">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Live Status</span>
                              <span className="text-xs font-semibold text-slate-300">
                                {occupied} of {total} slots occupied
                              </span>
                            </div>

                            <div className="text-right">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Hourly Pricing</span>
                              <span className="text-xs font-bold text-indigo-400">
                                ₹{listing.currentPricePerHour}/hr {listing.surgeMultiplier > 1 && `(🔥 ${listing.surgeMultiplier}x)`}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Dynamic Scheduler Component */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-base font-bold text-white">Availability Scheduler</h3>
                  <span className="text-xs text-indigo-400 font-semibold flex items-center gap-1 cursor-pointer"><Clock className="w-3.5 h-3.5" /> Adjust operating hours</span>
                </div>
                
                <div className="grid grid-cols-7 gap-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => {
                    const isWeekend = idx >= 5;
                    return (
                      <div key={day} className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-center flex flex-col justify-between min-h-[90px]">
                        <span className="text-xs font-bold text-slate-400">{day}</span>
                        <div className="my-1.5 flex justify-center">
                          <span className={`w-3 h-3 rounded-full ${!isWeekend ? "bg-indigo-500" : "bg-emerald-500"}`} />
                        </div>
                        <span className="text-[9px] font-semibold text-slate-500">
                          {!isWeekend ? "08:00-22:00" : "24 Hours"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side Column: Earnings calculator (1 col span) */}
        <div className="flex flex-col gap-6">
          
          {/* Earnings calculator */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-indigo-500" />
            <h3 className="text-base font-bold text-white mb-2">Earnings Estimator</h3>
            <p className="text-slate-400 text-xs mb-6">Estimate what you could earn by listing your vacant space on ParkLot.</p>
            
            <div className="flex flex-col gap-5">
              
              {/* Sliders */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-bold text-slate-300">
                  <span>Number of Spots</span>
                  <span className="text-indigo-400">{calcSpots} Spots</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={calcSpots}
                  onChange={(e) => setCalcSpots(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-bold text-slate-300">
                  <span>Expected Occupancy</span>
                  <span className="text-indigo-400">{calcOccupancy}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={calcOccupancy}
                  onChange={(e) => setCalcOccupancy(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Location Demand Tier</label>
                <div className="flex rounded-xl bg-slate-950 border border-slate-800 p-1">
                  {(["premium", "mid", "basic"] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setCalcTier(tier)}
                      className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all ${
                        calcTier === tier 
                          ? "bg-indigo-600 text-white" 
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {tier === "premium" ? "Premium" : tier === "mid" ? "High" : "Low"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Estimate display box */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mt-2 text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Estimated Monthly Revenue</span>
                <span className="text-3xl font-black text-indigo-400 mt-1 block">₹{calculatedMonthlyRevenue.toLocaleString("en-IN")}</span>
                <span className="text-[10px] text-slate-500 mt-1 block">based on 10 hours/day slot usage</span>
              </div>
              
              <div className="flex gap-2 items-start bg-slate-950/40 rounded-xl p-3 border border-slate-800 text-[10.5px] text-slate-400">
                <Zap className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5 fill-current" />
                <span>
                  <strong>Surge Multiplier Effect:</strong> Listings close to event centers (cricket stadium, arenas) earn up to <strong>2.5x more</strong> during match surges.
                </span>
              </div>

            </div>
          </div>

          {/* Tips card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <h4 className="text-sm font-bold text-white mb-2">How it works</h4>
            <ul className="text-xs text-slate-400 space-y-2.5 list-disc list-inside">
              <li>List your land, private driveway, or corporate lot for free.</li>
              <li>Wait for administrative verification of property documents.</li>
              <li>Toggle <strong>AI Dynamic pricing</strong> to maximize yields when local events spike.</li>
              <li>Monitor earnings in real-time as IoT ground sensors log occupied slots.</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}

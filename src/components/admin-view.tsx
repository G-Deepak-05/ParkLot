"use client";

import React, { useMemo } from "react";
import { useMarketplace } from "../context/MarketplaceContext";
import { 
  ShieldCheck, 
  MapPin, 
  Users, 
  Coins, 
  TrendingUp, 
  Zap, 
  CalendarRange, 
  FileText, 
  Trash2,
  Check,
  X,
  Clock
} from "lucide-react";

export default function AdminView() {
  const { listings, bookings, verifyProperty, systemMetrics, clearAllBookings } = useMarketplace();

  // Filter listings awaiting verification
  const pendingListings = useMemo(() => {
    return listings.filter(l => l.verificationStatus === "pending");
  }, [listings]);

  // growth metrics data
  const growthData = [
    { month: "Jan", listings: 4, bookings: 12 },
    { month: "Feb", listings: 6, bookings: 18 },
    { month: "Mar", listings: 10, bookings: 32 },
    { month: "Apr", listings: 15, bookings: 45 },
    { month: "May", listings: 22, bookings: 68 },
    { month: "Jun", listings: systemMetrics.totalListedSpaces / 3, bookings: bookings.length + 95 }
  ];

  return (
    <div className="flex flex-col gap-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white font-heading">
            Administrative Control Panel
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage owner onboarding verifications, booking ledgers, and live marketplace demand analytics.
          </p>
        </div>
        
        <button
          onClick={clearAllBookings}
          className="btn btn-secondary self-start sm:self-center border-rose-500/20 text-rose-400 hover:bg-rose-500/10 flex items-center gap-2 text-xs font-semibold"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Reset Simulator Data
        </button>
      </div>

      {/* KPI Metrics Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Spaces */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase tracking-wider">
            <span>Total Listed Spaces</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-3">{systemMetrics.totalListedSpaces} slots</p>
          <p className="text-[10px] text-slate-500 mt-1.5 flex items-center gap-1">
            <span className="text-emerald-400 font-bold">+{systemMetrics.marketplaceGrowthRate}%</span> growth this month
          </p>
        </div>

        {/* Partners / Owners */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase tracking-wider">
            <span>Partner Landowners</span>
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-3">
            {systemMetrics.verifiedOwners} <span className="text-xs font-medium text-slate-400">/ {systemMetrics.activeOwners} registered</span>
          </p>
          <p className="text-[10px] text-slate-500 mt-1.5">
            Verified owners active on discovery map
          </p>
        </div>

        {/* Bookings */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase tracking-wider">
            <span>Active Reservations</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <CalendarRange className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-3">
            {systemMetrics.activeBookingsCount} <span className="text-xs font-medium text-slate-400">bookings</span>
          </p>
          <p className="text-[10px] text-slate-500 mt-1.5">
            Average occupancy rate: <strong className="text-white font-bold">{Math.round(systemMetrics.averageOccupancyRate)}%</strong>
          </p>
        </div>

        {/* Revenue */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase tracking-wider">
            <span>Marketplace Payouts</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-white mt-3">₹{systemMetrics.totalRevenue.toLocaleString("en-IN")}</p>
          <p className="text-[10px] text-slate-500 mt-1.5 flex items-center gap-1">
            <span className="text-indigo-400 font-bold">15% platform commission</span> accrued
          </p>
        </div>

      </div>

      {/* Verification Queue & Active Bookings Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Verification Queue (2 cols) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Document Verification Queue */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
                Owner Registration Verification Queue
              </h3>
              <span className="text-xs text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full">
                {pendingListings.length} pending
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {pendingListings.length === 0 ? (
                <div className="bg-slate-950/40 border border-slate-800/80 border-dashed rounded-xl p-8 text-center text-slate-500 text-sm">
                  Verification queue is empty. All onboarded lots are verified.
                </div>
              ) : (
                pendingListings.map(listing => (
                  <div key={listing.id} className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-white text-sm">{listing.title}</h4>
                        <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full font-bold">
                          {listing.type}
                        </span>
                      </div>
                      
                      <div className="mt-1.5 text-xs text-slate-400 space-y-0.5">
                        <p><strong>Owner:</strong> {listing.ownerName} ({listing.ownerType})</p>
                        <p><strong>Address:</strong> {listing.address}</p>
                        <p><strong>Setup:</strong> {listing.totalSpots} spots @ ₹{listing.basePricePerHour}/hr • EV Charging: {listing.evChargingAvailable ? `Yes (${listing.evChargerSpeed})` : 'No'}</p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col gap-2 flex-shrink-0 self-end sm:self-center">
                      <button
                        onClick={() => verifyProperty(listing.id, true)}
                        className="btn btn-success py-1.5 px-3 rounded-lg text-xs font-bold flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Approve
                      </button>
                      <button
                        onClick={() => verifyProperty(listing.id, false)}
                        className="btn btn-secondary border-rose-500/20 text-rose-400 hover:bg-rose-500/10 py-1.5 px-3 rounded-lg text-xs font-bold flex items-center gap-1.5"
                      >
                        <X className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Active Bookings Ledger */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              Live Reservations Ledger
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500 font-bold">
                    <th className="py-2.5">Booking ID</th>
                    <th className="py-2.5">Location</th>
                    <th className="py-2.5">Plate</th>
                    <th className="py-2.5">Vehicle</th>
                    <th className="py-2.5">Duration</th>
                    <th className="py-2.5 text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {bookings.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-6 text-slate-500">
                        No active bookings logged in the system.
                      </td>
                    </tr>
                  ) : (
                    bookings.map(b => (
                      <tr key={b.id} className="text-slate-300">
                        <td className="py-2.5 font-mono text-[10px] text-indigo-400 font-semibold">{b.id}</td>
                        <td className="py-2.5 truncate max-w-[120px] font-semibold">{b.listingTitle}</td>
                        <td className="py-2.5 font-mono uppercase text-slate-400 font-bold bg-slate-950/60 rounded px-1">{b.vehiclePlate}</td>
                        <td className="py-2.5 uppercase font-medium">{b.vehicleType}</td>
                        <td className="py-2.5 text-slate-400">{b.totalHours} hrs</td>
                        <td className="py-2.5 text-right font-bold text-emerald-400">₹{b.totalAmount}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column: Growth Metrics (1 col) */}
        <div className="flex flex-col gap-6">
          
          {/* Growth chart panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <h3 className="text-base font-bold text-white mb-1">Growth Metrics</h3>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-4">
              Monthly Listings vs Bookings
            </span>

            {/* Visual Bar Chart */}
            <div className="flex items-end justify-between h-44 gap-3 border-b border-slate-800 pb-2 mb-4">
              {growthData.map((d) => {
                // scaling bars
                const listingsHeight = `${Math.min(100, Math.max(10, d.listings * 4))}%`;
                const bookingsHeight = `${Math.min(100, Math.max(15, d.bookings * 1.2))}%`;

                return (
                  <div key={d.month} className="flex-1 flex flex-col justify-end items-center h-full gap-2 group relative">
                    <div className="w-full flex justify-center items-end gap-1 h-32">
                      {/* Listings bar (indigo) */}
                      <div 
                        style={{ height: listingsHeight }}
                        className="w-2.5 bg-indigo-500 rounded-t-sm hover:brightness-125 transition-all"
                        title={`${d.listings} Listings`}
                      />
                      {/* Bookings bar (emerald) */}
                      <div 
                        style={{ height: bookingsHeight }}
                        className="w-2.5 bg-emerald-500 rounded-t-sm hover:brightness-125 transition-all"
                        title={`${d.bookings} Bookings`}
                      />
                    </div>
                    <span className="text-[10px] text-slate-500 font-bold">{d.month}</span>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex gap-4 justify-center text-[10px] text-slate-400 font-medium">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-indigo-500" /> New Listings</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Driver Bookings</span>
            </div>
          </div>

          {/* Event Surge Statistics Summary */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400 fill-current" />
              Surge Statistics
            </h4>
            
            <div className="space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-400">Stadium Area Occupancy:</span>
                <span className="font-bold text-white">
                  {listings.find(l => l.id.includes("stadium"))?.spots.filter(s => s.status === "occupied").length || 0} slots occupied
                </span>
              </div>

              <div className="flex justify-between border-b border-slate-800/60 pb-2">
                <span className="text-slate-400">Current Average Surge:</span>
                <span className="font-bold text-amber-400">
                  {systemMetrics.eventSurgeActive ? "2.2x Surge Lift" : "1.0x Base Rate"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Total Simulated Landowners:</span>
                <span className="font-bold text-white">7 Active</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

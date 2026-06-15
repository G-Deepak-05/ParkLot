"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Listing, Booking, EventConfig, LogEntry, Spot, VehicleType, EVChargerSpeed, PropertyType } from "../types";
import { initialListings, initialEvents, initialTemporaryListings, initialLogs } from "../data/mockData";

interface SystemMetrics {
  totalListedSpaces: number;
  activeOwners: number;
  verifiedOwners: number;
  activeBookingsCount: number;
  totalRevenue: number;
  averageOccupancyRate: number;
  eventSurgeActive: boolean;
  marketplaceGrowthRate: number; // static percentage or calculated
}

interface MarketplaceContextType {
  listings: Listing[];
  events: EventConfig[];
  bookings: Booking[];
  logs: LogEntry[];
  currentView: string;
  setCurrentView: (view: string) => void;
  systemMetrics: SystemMetrics;
  
  // Actions
  onboardProperty: (data: {
    title: string;
    ownerName: string;
    ownerType: string;
    type: PropertyType;
    address: string;
    totalSpots: number;
    basePricePerHour: number;
    evChargingAvailable: boolean;
    evChargerSpeed: EVChargerSpeed;
    operatingHours: string;
  }) => void;
  verifyProperty: (id: string, approve: boolean) => void;
  bookSpot: (listingId: string, spotId: string, vehicleType: VehicleType, plate: string, hours: number) => Booking | null;
  toggleEvent: (eventId: string) => void;
  triggerANPRGateScan: (plate: string) => void;
  triggerSensorToggle: (listingId: string, spotId: string) => void;
  clearAllBookings: () => void;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) throw new Error("useMarketplace must be used within a MarketplaceProvider");
  return context;
};

export const MarketplaceProvider = ({ children }: { children: ReactNode }) => {
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [events, setEvents] = useState<EventConfig[]>(initialEvents);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>(initialLogs);
  const [currentView, setCurrentView] = useState<string>("driver");

  const addLog = (source: LogEntry["source"], type: LogEntry["type"], message: string) => {
    const newLog: LogEntry = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toLocaleTimeString(),
      source,
      type,
      message
    };
    setLogs(prev => [newLog, ...prev.slice(0, 49)]); // Cap at 50 logs
  };

  // 1. Property Onboarding Workflow
  const onboardProperty = (data: {
    title: string;
    ownerName: string;
    ownerType: string;
    type: PropertyType;
    address: string;
    totalSpots: number;
    basePricePerHour: number;
    evChargingAvailable: boolean;
    evChargerSpeed: EVChargerSpeed;
    operatingHours: string;
  }) => {
    const spots: Spot[] = Array.from({ length: data.totalSpots }).map((_, idx) => {
      // Allocate slot types: 1 EV, 1 Bike, rest Cars
      let vType: VehicleType = "car";
      if (data.evChargingAvailable && idx === 0) vType = "ev";
      else if (idx === 1) vType = "bike";

      const spotId = `S-OB-${Date.now().toString().slice(-4)}-${idx + 1}`;
      return {
        id: spotId,
        label: `${vType === "ev" ? "EV" : vType === "bike" ? "B" : "C"}-${idx + 1}`,
        type: vType,
        status: "available",
        sensorId: `SNS-OB-${spotId}`,
        sensorStatus: "online",
        lastActive: "Just now"
      };
    });

    const newListing: Listing = {
      id: `lot-ob-${Date.now()}`,
      title: data.title,
      ownerName: data.ownerName,
      ownerType: data.ownerType,
      ownerVerified: false,
      verificationStatus: "pending",
      type: data.type,
      address: data.address,
      coords: {
        x: 100 + Math.random() * 600,
        y: 100 + Math.random() * 300
      },
      basePricePerHour: Number(data.basePricePerHour),
      currentPricePerHour: Number(data.basePricePerHour),
      surgeMultiplier: 1.0,
      totalSpots: data.totalSpots,
      evChargingAvailable: data.evChargingAvailable,
      evChargerSpeed: data.evChargerSpeed,
      imageUrl: data.type === "Vacant Land" 
        ? "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=400&q=80"
        : "https://images.unsplash.com/photo-1595275314026-a90952249c5e?auto=format&fit=crop&w=400&q=80",
      spots,
      operatingHours: data.operatingHours,
      dynamicPricingEnabled: true
    };

    setListings(prev => [...prev, newListing]);
    addLog("System", "info", `New property listed: "${data.title}" by ${data.ownerName}. Pending admin verification.`);
  };

  // 2. Admin Verification Process
  const verifyProperty = (id: string, approve: boolean) => {
    setListings(prev =>
      prev.map(lst => {
        if (lst.id === id) {
          const verificationStatus = approve ? "verified" : "rejected";
          addLog(
            "System",
            approve ? "success" : "danger",
            `Property "${lst.title}" registration has been ${verificationStatus.toUpperCase()} by Administrator.`
          );
          return {
            ...lst,
            verificationStatus,
            ownerVerified: approve
          };
        }
        return lst;
      })
    );
  };

  // 3. Driver Reservation Workflow
  const bookSpot = (listingId: string, spotId: string, vehicleType: VehicleType, plate: string, hours: number) => {
    let createdBooking: Booking | null = null;

    setListings(prevListings => {
      return prevListings.map(listing => {
        if (listing.id !== listingId) return listing;

        const updatedSpots = listing.spots.map(spot => {
          if (spot.id !== spotId) return spot;

          if (spot.status !== "available") {
            addLog("System", "danger", `Booking failed: Spot ${spot.label} is already ${spot.status}.`);
            return spot;
          }

          const rate = listing.currentPricePerHour;
          const amt = rate * hours;

          createdBooking = {
            id: `bk-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            listingId: listing.id,
            listingTitle: listing.title,
            spotId: spot.id,
            spotLabel: spot.label,
            vehicleType,
            vehiclePlate: plate.toUpperCase(),
            startTime: new Date(),
            endTime: new Date(Date.now() + hours * 60 * 60 * 1000),
            totalHours: hours,
            totalAmount: amt,
            status: "active"
          };

          addLog(
            "System",
            "success",
            `Spot ${spot.label} at "${listing.title}" RESERVED for Vehicle ${plate.toUpperCase()} (${hours} hrs @ ₹${rate}/hr).`
          );

          return {
            ...spot,
            status: "reserved" as const,
            assignedVehiclePlate: plate.toUpperCase(),
            lastActive: "Just now"
          };
        });

        return { ...listing, spots: updatedSpots };
      });
    });

    if (createdBooking) {
      setBookings(prev => [createdBooking!, ...prev]);
    }

    return createdBooking;
  };

  // 4. Dynamic Pricing Engine & Event Surge Integrations
  const toggleEvent = (eventId: string) => {
    let eventTitle = "";
    let isActivating = false;

    setEvents(prev =>
      prev.map(evt => {
        if (evt.id === eventId) {
          isActivating = !evt.active;
          eventTitle = evt.title;
          return { ...evt, active: isActivating };
        }
        return evt;
      })
    );

    if (isActivating) {
      addLog("Pricing Engine", "warning", `🚨 Event Alert: "${eventTitle}" started! Activating dynamic event surges.`);
      
      // Inject temporary land listings nearby Wankhede Stadium for the event
      if (eventId === "evt-cricket") {
        setListings(prev => {
          const filtered = prev.filter(l => !l.isTemporaryEventListing);
          return [...filtered, ...initialTemporaryListings];
        });
        addLog("System", "success", `Landowners listed temporary parking lots nearby. View newly listed spaces.`);
      }
    } else {
      addLog("Pricing Engine", "info", `Event "${eventTitle}" concluded. Surge parameters resetting to default.`);
      
      // Remove temporary listings
      if (eventId === "evt-cricket") {
        setListings(prev => prev.filter(l => !l.isTemporaryEventListing));
      }
    }
  };

  // Dynamic pricing algorithm based on active surges + local occupancy
  useEffect(() => {
    setListings(prev =>
      prev.map(listing => {
        // If owner disabled dynamic pricing, remain at base
        if (!listing.dynamicPricingEnabled) {
          return { ...listing, currentPricePerHour: listing.basePricePerHour, surgeMultiplier: 1.0 };
        }

        let multiplier = 1.0;

        // Apply active event surges (Wankhede Stadium event increases prices for nearby lots)
        events.forEach(evt => {
          if (evt.active) {
            if (evt.type === "cricket" && listing.id.includes("stadium") || listing.isTemporaryEventListing) {
              multiplier *= evt.surgeFactor; // e.g. 2.5x near Stadium
            } else if (evt.type === "conference" && listing.id.includes("bkc")) {
              multiplier *= evt.surgeFactor; // e.g. 1.4x at BKC
            } else {
              multiplier *= 1.15; // minor city-wide increase
            }
          }
        });

        // Apply local occupancy surge
        const occupiedCount = listing.spots.filter(s => s.status !== "available").length;
        const total = listing.spots.length;
        const occupancyRate = total > 0 ? occupiedCount / total : 0;

        if (occupancyRate >= 0.8) {
          multiplier *= 1.35; // high occupancy surge
        } else if (occupancyRate >= 0.5) {
          multiplier *= 1.15;
        } else if (occupancyRate < 0.2 && !events.some(e => e.active)) {
          multiplier *= 0.9; // off-peak discount
        }

        const rawPrice = listing.basePricePerHour * multiplier;
        const roundedPrice = Math.round(rawPrice / 5) * 5; // Round to nearest 5 Rupees

        return {
          ...listing,
          surgeMultiplier: Number(multiplier.toFixed(2)),
          currentPricePerHour: Math.max(listing.basePricePerHour, roundedPrice)
        };
      })
    );
  }, [events, bookings]);

  // 5. AI & IoT Gate Simulation
  const triggerANPRGateScan = (plate: string) => {
    const formattedPlate = plate.toUpperCase().trim();
    if (!formattedPlate) return;

    addLog("ANPR", "info", `Optical feed captured license plate: [${formattedPlate}]`);

    // Find if there is an active reservation matching this license plate
    let matchFound = false;

    setListings(prevListings => {
      let isModified = false;
      const nextListings = prevListings.map(listing => {
        const matchingSpotIndex = listing.spots.findIndex(
          s => s.status === "reserved" && s.assignedVehiclePlate === formattedPlate
        );

        if (matchingSpotIndex !== -1) {
          matchFound = true;
          isModified = true;
          const updatedSpots = [...listing.spots];
          updatedSpots[matchingSpotIndex] = {
            ...updatedSpots[matchingSpotIndex],
            status: "occupied",
            lastActive: "Just now"
          };

          addLog(
            "ANPR",
            "success",
            `✅ Access GRANTED: Match found. Opening barrier for [${formattedPlate}] to Slot ${updatedSpots[matchingSpotIndex].label} at "${listing.title}".`
          );

          return { ...listing, spots: updatedSpots };
        }
        return listing;
      });

      if (!matchFound) {
        addLog(
          "ANPR",
          "danger",
          `❌ Access DENIED: No active reservation found for Plate [${formattedPlate}].`
        );
      }

      return isModified ? nextListings : prevListings;
    });
  };

  // 6. Manual IoT Sensor Toggle (simulates real-world hardware update)
  const triggerSensorToggle = (listingId: string, spotId: string) => {
    setListings(prev =>
      prev.map(listing => {
        if (listing.id !== listingId) return listing;

        const updatedSpots = listing.spots.map(spot => {
          if (spot.id !== spotId) return spot;

          const oldStatus = spot.status;
          let newStatus: Spot["status"] = "available";
          let plate = spot.assignedVehiclePlate;

          if (oldStatus === "available") {
            newStatus = "occupied";
            plate = `MH-${10 + Math.floor(Math.random() * 89)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}-${1000 + Math.floor(Math.random() * 8999)}`;
            addLog(
              "IoT Sensor",
              "warning",
              `Slot ${spot.label} at "${listing.title}" sensor triggered: [OCCUPIED] by ${plate}.`
            );
          } else {
            newStatus = "available";
            plate = undefined;
            addLog(
              "IoT Sensor",
              "success",
              `Slot ${spot.label} at "${listing.title}" sensor triggered: [VACANT].`
            );
          }

          return {
            ...spot,
            status: newStatus,
            assignedVehiclePlate: plate,
            lastActive: "Just now"
          };
        });

        return { ...listing, spots: updatedSpots };
      })
    );
  };

  const clearAllBookings = () => {
    setBookings([]);
    // Reset all spots to available
    setListings(prev =>
      prev.map(lst => ({
        ...lst,
        spots: lst.spots.map(s => ({
          ...s,
          status: "available",
          assignedVehiclePlate: undefined
        }))
      }))
    );
    addLog("System", "info", "All reservations cleared. Simulated environment reset.");
  };

  // 7. Background Simulation Engine (Ground Loops / Sensor heartbeats)
  useEffect(() => {
    const interval = setInterval(() => {
      // 30% chance each tick that a slot gets occupied/vacated at random (excluding reserved slots)
      if (Math.random() < 0.3) {
        // Pick random listing, and random spot that is NOT reserved by our user (reservations start with active bookings)
        const verifiedListings = listings.filter(l => l.verificationStatus === "verified");
        if (verifiedListings.length === 0) return;

        const randomListing = verifiedListings[Math.floor(Math.random() * verifiedListings.length)];
        const eligibleSpots = randomListing.spots.filter(s => s.status !== "reserved");
        if (eligibleSpots.length === 0) return;

        const randomSpot = eligibleSpots[Math.floor(Math.random() * eligibleSpots.length)];

        setListings(prev =>
          prev.map(listing => {
            if (listing.id !== randomListing.id) return listing;

            const updatedSpots = listing.spots.map(spot => {
              if (spot.id !== randomSpot.id) return spot;

              const isOccupying = spot.status === "available";
              const newStatus = isOccupying ? "occupied" : "available";
              const plate = isOccupying
                ? `MH-${10 + Math.floor(Math.random() * 89)}-XX-${1000 + Math.floor(Math.random() * 8999)}`
                : undefined;

              addLog(
                "IoT Sensor",
                isOccupying ? "warning" : "success",
                `Sensor ${spot.sensorId} triggered: Slot ${spot.label} is now ${newStatus.toUpperCase()}${isOccupying ? ` (${plate})` : ""}.`
              );

              return {
                ...spot,
                status: newStatus as any,
                assignedVehiclePlate: plate,
                lastActive: "Just now"
              };
            });

            return { ...listing, spots: updatedSpots };
          })
        );
      }
    }, 8000); // Trigger every 8 seconds

    return () => clearInterval(interval);
  }, [listings]);

  // 8. Dynamic Aggregation for Admin metrics
  const verifiedListings = listings.filter(l => l.verificationStatus === "verified");
  const totalListedSpaces = verifiedListings.reduce((sum, lst) => sum + lst.totalSpots, 0);
  
  const uniqueOwners = new Set(listings.map(l => l.ownerName));
  const activeOwners = uniqueOwners.size;
  const verifiedOwners = new Set(listings.filter(l => l.verificationStatus === "verified").map(l => l.ownerName)).size;
  
  const activeBookingsCount = bookings.filter(b => b.status === "active").length;
  const totalRevenue = bookings.reduce((sum, b) => sum + b.totalAmount, 0);

  // Calculate Average Occupancy Rate
  const totalVerifiedSpots = verifiedListings.reduce((sum, l) => sum + l.spots.length, 0);
  const totalOccupiedSpots = verifiedListings.reduce(
    (sum, l) => sum + l.spots.filter(s => s.status === "occupied").length,
    0
  );
  const averageOccupancyRate = totalVerifiedSpots > 0 ? (totalOccupiedSpots / totalVerifiedSpots) * 100 : 0;
  
  const eventSurgeActive = events.some(e => e.active);

  const systemMetrics: SystemMetrics = {
    totalListedSpaces,
    activeOwners,
    verifiedOwners,
    activeBookingsCount,
    totalRevenue,
    averageOccupancyRate,
    eventSurgeActive,
    marketplaceGrowthRate: 14.8 // static representational metric
  };

  return (
    <MarketplaceContext.Provider
      value={{
        listings,
        events,
        bookings,
        logs,
        currentView,
        setCurrentView,
        systemMetrics,
        onboardProperty,
        verifyProperty,
        bookSpot,
        toggleEvent,
        triggerANPRGateScan,
        triggerSensorToggle,
        clearAllBookings
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

// TypeScript Interfaces for ParkLot Marketplace

export type VehicleType = "car" | "bike" | "ev";
export type EVChargerSpeed = "none" | "slow" | "fast";
export type PropertyType = "Vacant Land" | "Residential" | "Commercial" | "School" | "Hotel";
export type ListingVerificationStatus = "pending" | "verified" | "rejected";

export interface Spot {
  id: string;
  label: string; // e.g., "A-1"
  type: VehicleType;
  status: "available" | "occupied" | "reserved";
  sensorId: string;
  sensorStatus: "online" | "offline" | "error";
  lastActive: string;
  assignedVehiclePlate?: string;
}

export interface Listing {
  id: string;
  title: string;
  ownerName: string;
  ownerType: string;
  ownerVerified: boolean;
  verificationStatus: ListingVerificationStatus;
  type: PropertyType;
  address: string;
  coords: { x: number; y: number }; // For visual coordinate map positioning
  basePricePerHour: number;
  currentPricePerHour: number;
  surgeMultiplier: number;
  totalSpots: number;
  evChargingAvailable: boolean;
  evChargerSpeed: EVChargerSpeed;
  imageUrl: string;
  spots: Spot[];
  isTemporaryEventListing?: boolean; // If listed specifically during an event
  targetEventId?: string; // Links to active event
  operatingHours?: string; // e.g. "24/7" or "09:00 - 18:00"
  dynamicPricingEnabled: boolean; // Owner toggle
}

export interface Booking {
  id: string;
  listingId: string;
  listingTitle: string;
  spotId: string;
  spotLabel: string;
  vehicleType: VehicleType;
  vehiclePlate: string;
  startTime: Date;
  endTime: Date;
  totalHours: number;
  totalAmount: number;
  status: "active" | "completed" | "cancelled";
}

export interface EventConfig {
  id: string;
  title: string; // e.g. "IPL Cricket Match"
  type: "cricket" | "concert" | "festival" | "conference";
  venue: string; // e.g. "Wankhede Stadium"
  surgeFactor: number; // e.g. 2.2
  baseDemand: number; // 0 to 100
  active: boolean;
  icon: string;
  description: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  source: "ANPR" | "IoT Sensor" | "Pricing Engine" | "System";
  type: "info" | "success" | "warning" | "danger";
  message: string;
}

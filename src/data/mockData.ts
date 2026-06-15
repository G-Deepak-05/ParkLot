import { Listing, EventConfig, LogEntry } from "../types";

export const initialEvents: EventConfig[] = [
  {
    id: "evt-cricket",
    title: "IPL Cricket Match",
    type: "cricket",
    venue: "Wankhede Stadium, Churchgate",
    surgeFactor: 2.5,
    baseDemand: 95,
    active: false,
    icon: "🏏",
    description: "High-density crowd. Heavy demand for bike and car parking. Local landowners monetize driveways nearby."
  },
  {
    id: "evt-concert",
    title: "Coldplay Live Arena",
    type: "concert",
    venue: "DY Patil Stadium, Nerul",
    surgeFactor: 2.1,
    baseDemand: 85,
    active: false,
    icon: "🎸",
    description: "Evening surge. Premium car traffic with high demand for EV charging slots. Surge lasts 5 hours."
  },
  {
    id: "evt-festival",
    title: "Kala Ghoda Art Festival",
    type: "festival",
    venue: "Colaba Arts District",
    surgeFactor: 1.6,
    baseDemand: 70,
    active: false,
    icon: "🎨",
    description: "All-day congestion over wide area. Pedestrian crowds block traditional entryways; land-sharing peak."
  },
  {
    id: "evt-conference",
    title: "Global AI Tech Summit",
    type: "conference",
    venue: "Jio World Convention Centre, BKC",
    surgeFactor: 1.4,
    baseDemand: 60,
    active: false,
    icon: "💻",
    description: "Heavy corporate flow. High EV utilization (fast chargers). Active from 9 AM to 6 PM."
  }
];

export const initialListings: Listing[] = [
  {
    id: "lot-stadium-1",
    title: "Sharma Unused Land Plot",
    ownerName: "Rajesh Sharma",
    ownerType: "Individual",
    ownerVerified: true,
    verificationStatus: "verified",
    type: "Vacant Land",
    address: "Plot 14, Back Road (200m from Stadium Gate 3)",
    coords: { x: 380, y: 160 },
    basePricePerHour: 50,
    currentPricePerHour: 50,
    surgeMultiplier: 1.0,
    totalSpots: 10,
    evChargingAvailable: true,
    evChargerSpeed: "slow",
    imageUrl: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=400&q=80",
    dynamicPricingEnabled: true,
    operatingHours: "24/7",
    spots: [
      { id: "S-S1-01", label: "A-1", type: "car", status: "available", sensorId: "SNS-ST-101", sensorStatus: "online", lastActive: "2 mins ago" },
      { id: "S-S1-02", label: "A-2", type: "car", status: "occupied", sensorId: "SNS-ST-102", sensorStatus: "online", lastActive: "Just now", assignedVehiclePlate: "MH-01-BY-1920" },
      { id: "S-S1-03", label: "A-3", type: "car", status: "available", sensorId: "SNS-ST-103", sensorStatus: "online", lastActive: "5 mins ago" },
      { id: "S-S1-04", label: "A-4", type: "bike", status: "available", sensorId: "SNS-ST-104", sensorStatus: "online", lastActive: "1 min ago" },
      { id: "S-S1-05", label: "A-5", type: "bike", status: "occupied", sensorId: "SNS-ST-105", sensorStatus: "online", lastActive: "Just now", assignedVehiclePlate: "MH-02-ZZ-8822" },
      { id: "S-S1-06", label: "A-6", type: "bike", status: "available", sensorId: "SNS-ST-106", sensorStatus: "online", lastActive: "Just now" },
      { id: "S-S1-07", label: "E-1", type: "ev", status: "available", sensorId: "SNS-ST-107", sensorStatus: "online", lastActive: "15 mins ago" },
      { id: "S-S1-08", label: "E-2", type: "ev", status: "occupied", sensorId: "SNS-ST-108", sensorStatus: "online", lastActive: "Just now", assignedVehiclePlate: "MH-03-EV-4411" },
      { id: "S-S1-09", label: "B-1", type: "car", status: "available", sensorId: "SNS-ST-109", sensorStatus: "online", lastActive: "10 mins ago" },
      { id: "S-S1-10", label: "B-2", type: "car", status: "available", sensorId: "SNS-ST-110", sensorStatus: "online", lastActive: "4 mins ago" }
    ]
  },
  {
    id: "lot-bkc-corp",
    title: "Jio Tower Executive Garage",
    ownerName: "Reliance Infra Group",
    ownerType: "Commercial Owner",
    ownerVerified: true,
    verificationStatus: "verified",
    type: "Commercial",
    address: "Block G, Bandra Kurla Complex (BKC)",
    coords: { x: 700, y: 130 },
    basePricePerHour: 120,
    currentPricePerHour: 120,
    surgeMultiplier: 1.0,
    totalSpots: 8,
    evChargingAvailable: true,
    evChargerSpeed: "fast",
    imageUrl: "https://images.unsplash.com/photo-1506521788701-1e13a4ea8379?auto=format&fit=crop&w=400&q=80",
    dynamicPricingEnabled: true,
    operatingHours: "08:00 - 23:00",
    spots: [
      { id: "S-BK-201", label: "EV-01", type: "ev", status: "occupied", sensorId: "SNS-BK-201", sensorStatus: "online", lastActive: "Just now", assignedVehiclePlate: "MH-02-FE-4491" },
      { id: "S-BK-202", label: "EV-02", type: "ev", status: "available", sensorId: "SNS-BK-202", sensorStatus: "online", lastActive: "12 mins ago" },
      { id: "S-BK-203", label: "EV-03", type: "ev", status: "available", sensorId: "SNS-BK-203", sensorStatus: "online", lastActive: "Just now" },
      { id: "S-BK-204", label: "EV-04", type: "ev", status: "occupied", sensorId: "SNS-BK-204", sensorStatus: "online", lastActive: "Just now", assignedVehiclePlate: "MH-12-GG-0099" },
      { id: "S-BK-205", label: "C-01", type: "car", status: "available", sensorId: "SNS-BK-205", sensorStatus: "online", lastActive: "4 mins ago" },
      { id: "S-BK-206", label: "C-02", type: "car", status: "occupied", sensorId: "SNS-BK-206", sensorStatus: "online", lastActive: "Just now", assignedVehiclePlate: "MH-04-AX-5621" },
      { id: "S-BK-207", label: "C-03", type: "car", status: "available", sensorId: "SNS-BK-207", sensorStatus: "online", lastActive: "Just now" },
      { id: "S-BK-208", label: "C-04", type: "car", status: "available", sensorId: "SNS-BK-208", sensorStatus: "online", lastActive: "8 mins ago" }
    ]
  },
  {
    id: "lot-bandra-apt",
    title: "Seabreeze Apts Spare Driveway",
    ownerName: "Ananya Goel",
    ownerType: "Apartment Owner",
    ownerVerified: true,
    verificationStatus: "verified",
    type: "Residential",
    address: "Carter Road, Bandra West (near Promenade)",
    coords: { x: 180, y: 350 },
    basePricePerHour: 70,
    currentPricePerHour: 70,
    surgeMultiplier: 1.0,
    totalSpots: 4,
    evChargingAvailable: false,
    evChargerSpeed: "none",
    imageUrl: "https://images.unsplash.com/photo-1545179605-1296651bc9b4?auto=format&fit=crop&w=400&q=80",
    dynamicPricingEnabled: false,
    operatingHours: "07:00 - 22:00",
    spots: [
      { id: "S-SB-301", label: "P-1", type: "car", status: "available", sensorId: "SNS-SB-301", sensorStatus: "online", lastActive: "1 hour ago" },
      { id: "S-SB-302", label: "P-2", type: "car", status: "occupied", sensorId: "SNS-SB-302", sensorStatus: "online", lastActive: "Just now", assignedVehiclePlate: "MH-02-BY-2345" },
      { id: "S-SB-303", label: "P-3", type: "bike", status: "available", sensorId: "SNS-SB-303", sensorStatus: "online", lastActive: "Just now" },
      { id: "S-SB-304", label: "P-4", type: "bike", status: "available", sensorId: "SNS-SB-304", sensorStatus: "online", lastActive: "Just now" }
    ]
  },
  {
    id: "lot-linking-school",
    title: "Greenwood High School Ground",
    ownerName: "Fr. Benedict Pinto (Principal)",
    ownerType: "Educational Institution",
    ownerVerified: true,
    verificationStatus: "verified",
    type: "School",
    address: "Linking Road (Opposite Shoppers Stop)",
    coords: { x: 450, y: 450 },
    basePricePerHour: 40,
    currentPricePerHour: 40,
    surgeMultiplier: 1.0,
    totalSpots: 6,
    evChargingAvailable: false,
    evChargerSpeed: "none",
    imageUrl: "https://images.unsplash.com/photo-1588072401702-f150f49e637f?auto=format&fit=crop&w=400&q=80",
    dynamicPricingEnabled: true,
    operatingHours: "Weekend Only (Sat-Sun)",
    spots: [
      { id: "S-GW-401", label: "S-1", type: "car", status: "available", sensorId: "SNS-GW-401", sensorStatus: "online", lastActive: "25 mins ago" },
      { id: "S-GW-402", label: "S-2", type: "car", status: "available", sensorId: "SNS-GW-402", sensorStatus: "online", lastActive: "Just now" },
      { id: "S-GW-403", label: "S-3", type: "car", status: "occupied", sensorId: "SNS-GW-403", sensorStatus: "online", lastActive: "Just now", assignedVehiclePlate: "MH-43-AK-9999" },
      { id: "S-GW-404", label: "S-4", type: "car", status: "available", sensorId: "SNS-GW-404", sensorStatus: "online", lastActive: "15 mins ago" },
      { id: "S-GW-405", label: "S-5", type: "bike", status: "available", sensorId: "SNS-GW-405", sensorStatus: "online", lastActive: "Just now" },
      { id: "S-GW-406", label: "S-6", type: "bike", status: "occupied", sensorId: "SNS-GW-406", sensorStatus: "online", lastActive: "Just now", assignedVehiclePlate: "MH-01-MM-8787" }
    ]
  }
];

// Event-specific temporary listings (e.g. homeowners nearby who only list when Wankhede or DY Patil has an event)
export const initialTemporaryListings: Listing[] = [
  {
    id: "temp-lot-1",
    title: "Chowpatty House Vacant Garden",
    ownerName: "Milind Deora",
    ownerType: "Individual Landowner",
    ownerVerified: true,
    verificationStatus: "verified",
    type: "Vacant Land",
    address: "Netaji Subhash Rd (450m from Stadium Gate 1)",
    coords: { x: 310, y: 190 },
    basePricePerHour: 60,
    currentPricePerHour: 60,
    surgeMultiplier: 1.0,
    totalSpots: 5,
    evChargingAvailable: false,
    evChargerSpeed: "none",
    imageUrl: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=400&q=80",
    dynamicPricingEnabled: true,
    operatingHours: "Event Duration Only",
    isTemporaryEventListing: true,
    targetEventId: "evt-cricket",
    spots: [
      { id: "S-TMP1-01", label: "T1-1", type: "car", status: "available", sensorId: "SNS-TMP1-101", sensorStatus: "online", lastActive: "Online" },
      { id: "S-TMP1-02", label: "T1-2", type: "car", status: "available", sensorId: "SNS-TMP1-102", sensorStatus: "online", lastActive: "Online" },
      { id: "S-TMP1-03", label: "T1-3", type: "car", status: "available", sensorId: "SNS-TMP1-103", sensorStatus: "online", lastActive: "Online" },
      { id: "S-TMP1-04", label: "T1-4", type: "bike", status: "available", sensorId: "SNS-TMP1-104", sensorStatus: "online", lastActive: "Online" },
      { id: "S-TMP1-05", label: "T1-5", type: "bike", status: "available", sensorId: "SNS-TMP1-105", sensorStatus: "online", lastActive: "Online" }
    ]
  },
  {
    id: "temp-lot-2",
    title: "Churchgate School Ground",
    ownerName: "Churchgate Society Trust",
    ownerType: "Institution",
    ownerVerified: true,
    verificationStatus: "verified",
    type: "School",
    address: "Maharshi Karve Rd (350m from Stadium Gate 5)",
    coords: { x: 420, y: 220 },
    basePricePerHour: 55,
    currentPricePerHour: 55,
    surgeMultiplier: 1.0,
    totalSpots: 6,
    evChargingAvailable: true,
    evChargerSpeed: "slow",
    imageUrl: "https://images.unsplash.com/photo-1595275314026-a90952249c5e?auto=format&fit=crop&w=400&q=80",
    dynamicPricingEnabled: true,
    operatingHours: "Event Duration Only",
    isTemporaryEventListing: true,
    targetEventId: "evt-cricket",
    spots: [
      { id: "S-TMP2-01", label: "T2-1", type: "car", status: "available", sensorId: "SNS-TMP2-201", sensorStatus: "online", lastActive: "Online" },
      { id: "S-TMP2-02", label: "T2-2", type: "car", status: "available", sensorId: "SNS-TMP2-202", sensorStatus: "online", lastActive: "Online" },
      { id: "S-TMP2-03", label: "T2-3", type: "ev", status: "available", sensorId: "SNS-TMP2-203", sensorStatus: "online", lastActive: "Online" },
      { id: "S-TMP2-04", label: "T2-4", type: "ev", status: "available", sensorId: "SNS-TMP2-204", sensorStatus: "online", lastActive: "Online" },
      { id: "S-TMP2-05", label: "T2-5", type: "bike", status: "available", sensorId: "SNS-TMP2-205", sensorStatus: "online", lastActive: "Online" },
      { id: "S-TMP2-06", label: "T2-6", type: "bike", status: "available", sensorId: "SNS-TMP2-206", sensorStatus: "online", lastActive: "Online" }
    ]
  }
];

export const initialLogs: LogEntry[] = [
  {
    id: "log-1",
    timestamp: new Date().toLocaleTimeString(),
    source: "System",
    type: "info",
    message: "ParkLot Core Marketplace Node Initialized."
  },
  {
    id: "log-2",
    timestamp: new Date().toLocaleTimeString(),
    source: "IoT Sensor",
    type: "success",
    message: "Connected 28 ground-loop slot occupancy sensors."
  },
  {
    id: "log-3",
    timestamp: new Date().toLocaleTimeString(),
    source: "ANPR",
    type: "success",
    message: "ANPR Gate Camera online, streaming optical feeds."
  },
  {
    id: "log-4",
    timestamp: new Date().toLocaleTimeString(),
    source: "Pricing Engine",
    type: "info",
    message: "Dynamic pricing module running under default demand factor."
  }
];

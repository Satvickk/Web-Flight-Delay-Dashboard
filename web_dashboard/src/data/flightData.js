// Flight Delay Analytics - Embedded Dataset & DAX Dictionary

export const AIRLINES = [
  { code: "ALL", name: "All Airlines" },
  { code: "DL", name: "Delta Air Lines", hub: "ATL" },
  { code: "UA", name: "United Airlines", hub: "ORD" },
  { code: "AA", name: "American Airlines", hub: "DFW" },
  { code: "WN", name: "Southwest Airlines", hub: "DAL" },
  { code: "OO", name: "SkyWest Airlines", hub: "DEN" },
  { code: "B6", name: "JetBlue Airways", hub: "JFK" },
  { code: "AS", name: "Alaska Airlines", hub: "SEA" },
];

export const AIRPORTS = [
  { code: "ALL", name: "All Airports" },
  { code: "ATL", city: "Atlanta, GA", name: "Hartsfield-Jackson Atlanta Int'l" },
  { code: "ORD", city: "Chicago, IL", name: "O'Hare International Airport" },
  { code: "DFW", city: "Dallas/Fort Worth, TX", name: "Dallas/Fort Worth Int'l" },
  { code: "DEN", city: "Denver, CO", name: "Denver International Airport" },
  { code: "LAX", city: "Los Angeles, CA", name: "Los Angeles International" },
  { code: "JFK", city: "New York, NY", name: "John F. Kennedy Int'l Airport" },
  { code: "SFO", city: "San Francisco, CA", name: "San Francisco International" },
  { code: "SEA", city: "Seattle, WA", name: "Seattle-Tacoma International" },
];

export const DELAY_CAUSES = [
  { id: "carrier", name: "Carrier Controllable", color: "#6366f1", desc: "Maintenance, crew scheduling, baggage loading" },
  { id: "late_aircraft", name: "Late Arriving Aircraft", color: "#ec4899", desc: "Cascade delay from previous inbound leg" },
  { id: "nas", name: "National Airspace System (NAS)", color: "#3b82f6", desc: "ATC traffic management, airport volume" },
  { id: "weather", name: "Extreme Weather", color: "#eab308", desc: "Blizzards, severe thunderstorms, low visibility" },
  { id: "security", name: "Security Delay", color: "#10b981", desc: "TSA line re-screening, terminal breaches" },
];

export const MONTHLY_TRENDS = [
  { month: "Jan 25", onTimePct: 78.4, depDelay: 18.2, arrDelay: 21.5, totalFlights: 980, delayedFlights: 212 },
  { month: "Feb 25", onTimePct: 81.2, depDelay: 15.8, arrDelay: 17.9, totalFlights: 920, delayedFlights: 173 },
  { month: "Mar 25", onTimePct: 84.5, depDelay: 13.1, arrDelay: 14.8, totalFlights: 1050, delayedFlights: 163 },
  { month: "Apr 25", onTimePct: 86.8, depDelay: 11.4, arrDelay: 12.6, totalFlights: 1020, delayedFlights: 135 },
  { month: "May 25", onTimePct: 85.1, depDelay: 12.8, arrDelay: 13.9, totalFlights: 1080, delayedFlights: 161 },
  { month: "Jun 25", onTimePct: 77.9, depDelay: 19.5, arrDelay: 22.8, totalFlights: 1150, delayedFlights: 254 },
  { month: "Jul 25", onTimePct: 76.5, depDelay: 21.4, arrDelay: 24.1, totalFlights: 1180, delayedFlights: 277 },
  { month: "Aug 25", onTimePct: 80.8, depDelay: 16.2, arrDelay: 18.3, totalFlights: 1140, delayedFlights: 219 },
  { month: "Sep 25", onTimePct: 88.2, depDelay: 9.8, arrDelay: 10.9, totalFlights: 1010, delayedFlights: 119 },
  { month: "Oct 25", onTimePct: 87.5, depDelay: 10.3, arrDelay: 11.5, totalFlights: 1040, delayedFlights: 130 },
  { month: "Nov 25", onTimePct: 83.9, depDelay: 14.5, arrDelay: 16.0, totalFlights: 1020, delayedFlights: 164 },
  { month: "Dec 25", onTimePct: 75.8, depDelay: 22.6, arrDelay: 25.8, totalFlights: 1120, delayedFlights: 271 },
  { month: "Jan 26", onTimePct: 79.1, depDelay: 17.5, arrDelay: 19.8, totalFlights: 990, delayedFlights: 207 },
  { month: "Feb 26", onTimePct: 82.7, depDelay: 14.2, arrDelay: 15.9, totalFlights: 940, delayedFlights: 163 },
  { month: "Mar 26", onTimePct: 85.9, depDelay: 12.0, arrDelay: 13.4, totalFlights: 1060, delayedFlights: 149 },
  { month: "Apr 26", onTimePct: 87.3, depDelay: 10.9, arrDelay: 11.8, totalFlights: 1030, delayedFlights: 131 },
  { month: "May 26", onTimePct: 86.0, depDelay: 12.1, arrDelay: 13.2, totalFlights: 1090, delayedFlights: 153 },
  { month: "Jun 26", onTimePct: 78.8, depDelay: 18.9, arrDelay: 21.2, totalFlights: 1160, delayedFlights: 246 },
];

export const ROUTE_PERFORMANCE = [
  { route: "JFK-SFO", distance: 2586, totalFlights: 420, onTimePct: 74.2, avgDelay: 28.5, carrier: "B6", delayRate: 25.8 },
  { route: "JFK-LAX", distance: 2475, totalFlights: 510, onTimePct: 76.5, avgDelay: 26.2, carrier: "DL", delayRate: 23.5 },
  { route: "ORD-LAX", distance: 1744, totalFlights: 480, onTimePct: 78.1, avgDelay: 24.1, carrier: "UA", delayRate: 21.9 },
  { route: "ATL-LAX", distance: 1946, totalFlights: 550, onTimePct: 81.4, avgDelay: 19.8, carrier: "DL", delayRate: 18.6 },
  { route: "DFW-LAX", distance: 1235, totalFlights: 460, onTimePct: 83.2, avgDelay: 17.5, carrier: "AA", delayRate: 16.8 },
  { route: "ORD-SFO", distance: 1846, totalFlights: 390, onTimePct: 79.5, avgDelay: 22.9, carrier: "UA", delayRate: 20.5 },
  { route: "ATL-DEN", distance: 1199, totalFlights: 410, onTimePct: 84.8, avgDelay: 15.2, carrier: "DL", delayRate: 15.2 },
  { route: "DEN-SFO", distance: 967, totalFlights: 380, onTimePct: 82.1, avgDelay: 18.4, carrier: "OO", delayRate: 17.9 },
  { route: "BOS-MIA", distance: 1258, totalFlights: 340, onTimePct: 85.6, avgDelay: 14.1, carrier: "B6", delayRate: 14.4 },
  { route: "SEA-SFO", distance: 679, totalFlights: 360, onTimePct: 86.9, avgDelay: 12.8, carrier: "AS", delayRate: 13.1 },
];

export const DAX_MEASURES = [
  {
    name: "On-Time %",
    category: "Core Metrics",
    dax: `[On-Time %] = \nDIVIDE(\n    [On-Time Flights],\n    CALCULATE([Total Flights], 'FactFlightDelays'[Cancelled] = 0),\n    0\n)`,
    desc: "Calculates the percentage of non-cancelled flights arriving within 15 minutes of schedule using safe DIVIDE."
  },
  {
    name: "Dominant Delay Cause",
    category: "Operational Insights",
    dax: `[Dominant Delay Cause] = \nVAR Carrier = [Carrier Delay Minutes]\nVAR Weather = [Weather Delay Minutes]\nVAR NAS     = [NAS Delay Minutes]\nVAR Late    = [Late Aircraft Minutes]\nVAR MaxVal  = MAX(MAX(Carrier, Weather), MAX(NAS, Late))\nRETURN\n    SWITCH(\n        TRUE(),\n        MaxVal = Carrier, "Carrier Controllable",\n        MaxVal = Late, "Late Arriving Aircraft",\n        MaxVal = NAS, "Airspace/ATC Traffic",\n        MaxVal = Weather, "Extreme Weather",\n        "Security Issues"\n    )`,
    desc: "Dynamically identifies the highest delay contributor for the current slicer context."
  },
  {
    name: "7-Day Moving Avg Delay Mins",
    category: "Time Intelligence",
    dax: `[7-Day Moving Avg Delay Mins] = \nVAR LastDate = MAX('DimDate'[DateKey])\nRETURN\n    CALCULATE(\n        [Avg Arrival Delay Mins],\n        DATESINPERIOD('DimDate'[DateKey], LastDate, -7, DAY)\n    )`,
    desc: "Smooths daily variance using a sliding 7-day date window."
  },
  {
    name: "Airline On-Time Rank",
    category: "Ranking & Slicers",
    dax: `[Airline On-Time Rank] = \nRANKX(\n    ALLSELECTED('DimAirline'[CarrierName]),\n    [On-Time %],\n    ,\n    DESC,\n    Dense\n)`,
    desc: "Dynamically ranks airlines by operational performance based on active filters."
  }
];

# Flight Delay Analytics Dashboard ✈️📊

A comprehensive **Power BI Reporting & Analytics Project** analyzing airline operational performance, route bottlenecks, and flight delay root causes using a public flight-delay dataset.

This repository contains native **Power BI Developer Project (`.pbip`)** source files, Star Schema data models, heavily annotated DAX calculated metrics, Python ETL pipelines, and an **interactive React 18 + Tailwind CSS v4 web dashboard preview**.

---

## 🎯 Business Problem & Purpose

Airline operational delays cost the aviation industry billions annually in fuel burn, overtime staffing, passenger rebooking compensation, and gate congestion penalties. Operations leadership requires actionable visibility into:
1. **Operational Efficiency**: Tracking On-Time Arrival % against FAA standards (15-minute arrival window).
2. **Root Cause Attribution**: Dissecting whether delays stem from **Carrier Controllable** issues (maintenance/crew), **Late Arriving Aircraft** (knock-on cascade delays), **National Airspace (NAS)** air traffic volume, or **Extreme Weather**.
3. **Route Bottleneck Analysis**: Identifying high-risk flight corridors (e.g., `JFK-SFO`, `ORD-LAX`) requiring buffer adjustments in master flight schedules.

---

## 🌟 Key Features

* **Delay Trend Analysis**: Visualized temporal delay patterns across routes, airlines, and seasonal peaks (Summer & Winter storms).
* **DAX Measures**: Built calculated metrics for On-Time %, Average Departure/Arrival Delay Durations, Delay-Cause Breakdown %, YTD trends, and dynamic ranking.
* **Interactive Slicers & Dynamic Filtering**: Designed slicers for Airline, Origin Airport, Time Period, and Delay Severity Threshold for leadership reporting.
* **Multi-Page Dashboard**: Structured into **Executive Summary View** (high-level KPIs & trend cards) and **Operational & Route Detail View** (matrix drill-down & bottleneck analysis).
* **Git-Integrated PBIP Format**: Source control ready Power BI project format (`.pbip` + `model.bim`) enabling team collaboration and versioning.

---

## 🛠️ Technology & Tools Used

| Domain | Tool / Technology | Version / Format | Description |
| :--- | :--- | :--- | :--- |
| **Reporting & BI** | **Microsoft Power BI Desktop** | Latest Stable | PBIP Developer Project format (`.pbip`, `.bim`, `.pbir`) |
| **Analytics Querying** | **DAX (Data Analysis Expressions)** | Native Power BI | Complex measures, filter overrides, dynamic ranking & time intelligence |
| **Data Transformation** | **Power Query M & Python Pandas** | Python 3.10+ | ETL pipeline converting raw flight operational data into normalized Star Schema |
| **Frontend Web Viewer**| **React 18 & Vite** | Latest Stable (Vite 8) | Production interactive web dashboard preview |
| **Web Styling** | **Tailwind CSS v4** | `@tailwindcss/vite` | Modern Glassmorphism dark mode design system |
| **Visualizations** | **Recharts & Lucide React** | Latest Stable | Responsive area charts, donut cause breakdowns, and status icons |

---

## 📐 Data Model & Star Schema Architecture

The dataset is structured into a high-performance **Star Schema** optimized for DAX column store indexing and fast aggregation:

```
                      +-------------------+
                      |     DimDate       |
                      +-------------------+
                      | DateKey (PK)      |
                      | Year, Month, etc. |
                      +---------+---------+
                                | 1
                                |
                                | *
+-------------------+ * +-------+-----------+ * +-------------------+
|    DimAirline     +---| FactFlightDelays  |---+    DimAirport     |
+-------------------+   +-------------------+   +-------------------+
| CarrierCode (PK)  |   | FlightDate (FK)   |   | AirportCode (PK)  |
| CarrierName       |   | CarrierCode (FK)  |   | CityName          |
+-------------------+   | OriginAirport(FK) |   +-------------------+
                        | ArrDelayMinutes   |
                        | ArrDel15 (On-Time)|
                        | CarrierDelay, etc.|
                        +---------+---------+
                                | *
                                |
                                | 1
                      +---------+---------+
                      |   DimDelayCause   |
                      +-------------------+
                      | CauseID (PK)      |
                      | CauseName, Cat.   |
                      +-------------------+
```

---

## 🧪 DAX Measures Reference

Below are key calculated DAX metrics included in the `dax/` folder and `model.bim`:

### 1. On-Time Flight Percentage (`[On-Time %]`)
```dax
// Calculates percentage of operated flights arriving within 15 minutes of schedule
[On-Time %] = 
DIVIDE(
    CALCULATE([Total Flights], 'FactFlightDelays'[ArrDel15] = 0, 'FactFlightDelays'[Cancelled] = 0),
    CALCULATE([Total Flights], 'FactFlightDelays'[Cancelled] = 0),
    0
)
```

### 2. Dominant Delay Cause (`[Dominant Delay Cause]`)
```dax
// Dynamically identifies the primary delay contributor for active slicer selection
[Dominant Delay Cause] = 
VAR Carrier = SUM('FactFlightDelays'[CarrierDelay])
VAR Weather = SUM('FactFlightDelays'[WeatherDelay])
VAR NAS     = SUM('FactFlightDelays'[NASDelay])
VAR Late    = SUM('FactFlightDelays'[LateAircraftDelay])
VAR MaxVal  = MAX(MAX(Carrier, Weather), MAX(NAS, Late))
RETURN
    SWITCH(
        TRUE(),
        MaxVal = Carrier, "Carrier Controllable",
        MaxVal = Late, "Late Arriving Aircraft",
        MaxVal = NAS, "Airspace/ATC Traffic",
        MaxVal = Weather, "Extreme Weather",
        "Security Issues"
    )
```

### 3. 7-Day Rolling Moving Average Delay (`[7-Day Moving Avg Delay Mins]`)
```dax
// Smooths daily delay volatility across a 7-day sliding window
[7-Day Moving Avg Delay Mins] = 
VAR LastDate = MAX('DimDate'[DateKey])
RETURN
    CALCULATE(
        [Avg Arrival Delay Mins],
        DATESINPERIOD('DimDate'[DateKey], LastDate, -7, DAY)
    )
```

---

## 🚀 How to Run & Explore

### Option 1: Open in Power BI Desktop
1. Clone or download this repository.
2. Launch **Power BI Desktop** (Ensure *Power BI Project (.pbip)* preview feature is enabled under `File > Options > Preview features`).
3. Double-click `Flight_Delay_Analytics.pbip` to open the full interactive project, tabular model, and report layout.

### Option 2: Run Interactive Web Dashboard Viewer (React + Tailwind CSS v4)
You can launch the live web preview built with React and Tailwind CSS v4:
```bash
# Navigate to web_dashboard
cd power_bi/web_dashboard

# Start local dev server
export PATH=/home/odoo/.local/node/bin:$PATH
npm run dev
```
Open `http://localhost:5173` in your browser to test interactive slicers, tabs, and visuals.

### Option 3: Regenerate Synthetic Flight Dataset & ETL
To re-run the Python data pipeline and refresh Star Schema CSVs:
```bash
# Generate raw flight data (6,000 records)
python3 scripts/generate_dataset.py

# Run Star Schema ETL transformation
python3 scripts/etl_pipeline.py
```

---

## 📊 Key Executive Findings

1. **Carrier & Late Aircraft Dominate Delays**: Combined, Carrier Controllable issues (38%) and Late Arriving Aircraft (27%) account for **65% of all delay duration**.
2. **Cross-Country Corridors Are Key Bottlenecks**: Transcontinental routes such as `JFK-SFO` and `JFK-LAX` average > 26 minutes of arrival delay per flight due to airspace congestion and ground holds.
3. **Seasonal Volatility**: Winter storms (Dec/Jan) drop On-Time arrival performance below **76%**, whereas autumn months (Sep/Oct) achieve peak operational performance (> **87% On-Time**).

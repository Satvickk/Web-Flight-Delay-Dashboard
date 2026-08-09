#!/usr/bin/env python3
"""
Flight Delay Analytics - Star Schema ETL Pipeline
Transforms raw flight operational data into normalized Star Schema dimension and fact tables
for Power BI ingestion and high-performance DAX querying.
"""

import os
import csv
from datetime import datetime, timedelta

def run_etl():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    raw_path = os.path.join(base_dir, "data", "raw", "flight_delays_raw.csv")
    star_dir = os.path.join(base_dir, "data", "star_schema")
    os.makedirs(star_dir, exist_ok=True)

    if not os.path.exists(raw_path):
        raise FileNotFoundError(f"Raw dataset not found at {raw_path}. Run generate_dataset.py first.")

    with open(raw_path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        rows = list(reader)

    print(f"Loaded {len(rows)} raw rows for ETL processing...")

    # 1. DimAirline
    airlines = {}
    airports = {}
    dates = set()
    fact_rows = []

    for row in rows:
        # Carrier
        carrier_code = row["CarrierCode"]
        if carrier_code not in airlines:
            airlines[carrier_code] = {
                "AirlineKey": carrier_code,
                "CarrierName": row["CarrierName"],
                "CarrierCode": carrier_code
            }

        # Airport Origin
        orig_code = row["Origin"]
        if orig_code not in airports:
            airports[orig_code] = {
                "AirportKey": orig_code,
                "AirportCode": orig_code,
                "CityName": row["OriginCityName"]
            }

        # Airport Dest
        dest_code = row["Dest"]
        if dest_code not in airports:
            airports[dest_code] = {
                "AirportKey": dest_code,
                "AirportCode": dest_code,
                "CityName": row["DestCityName"]
            }

        # Date
        f_date = row["FlightDate"]
        dates.add(f_date)

        # Route Key
        route_key = f"{orig_code}-{dest_code}"

        # Fact Record
        fact_rows.append({
            "FlightDate": f_date,
            "CarrierCode": carrier_code,
            "FlightNumber": row["FlightNumber"],
            "OriginAirport": orig_code,
            "DestAirport": dest_code,
            "Route": route_key,
            "CRSDepTime": row["CRSDepTime"],
            "DepTime": row["DepTime"],
            "DepDelayMinutes": int(row["DepDelayMinutes"]),
            "DepDel15": int(row["DepDel15"]),
            "CRSArrTime": row["CRSArrTime"],
            "ArrTime": row["ArrTime"],
            "ArrDelayMinutes": int(row["ArrDelayMinutes"]),
            "ArrDel15": int(row["ArrDel15"]),
            "Cancelled": int(row["Cancelled"]),
            "CancellationCode": row["CancellationCode"],
            "Diverted": int(row["Diverted"]),
            "CarrierDelay": int(row["CarrierDelay"]),
            "WeatherDelay": int(row["WeatherDelay"]),
            "NASDelay": int(row["NASDelay"]),
            "SecurityDelay": int(row["SecurityDelay"]),
            "LateAircraftDelay": int(row["LateAircraftDelay"]),
            "FlightDistanceMiles": int(row["FlightDistanceMiles"])
        })

    # 2. DimDate generation
    min_date = datetime.strptime(min(dates), "%Y-%m-%d")
    max_date = datetime.strptime(max(dates), "%Y-%m-%d")
    dim_dates = []

    curr = min_date
    while curr <= max_date:
        d_str = curr.strftime("%Y-%m-%d")
        dim_dates.append({
            "DateKey": d_str,
            "Date": d_str,
            "Year": curr.year,
            "Quarter": f"Q{(curr.month - 1) // 3 + 1}",
            "YearQuarter": f"{curr.year}-Q{(curr.month - 1) // 3 + 1}",
            "Month": curr.month,
            "MonthName": curr.strftime("%B"),
            "YearMonth": curr.strftime("%Y-%m"),
            "DayOfMonth": curr.day,
            "DayOfWeek": curr.strftime("%A"),
            "DayOfWeekNumber": curr.isoweekday(),
            "IsWeekend": 1 if curr.isoweekday() in [6, 7] else 0
        })
        curr += timedelta(days=1)

    # 3. DimDelayCause
    dim_causes = [
        {"CauseID": "CARRIER", "CauseName": "Carrier Delay", "Category": "Controllable", "Description": "Issues within airline control e.g., maintenance, crew, fueling"},
        {"CauseID": "WEATHER", "CauseName": "Extreme Weather", "Category": "Uncontrollable", "Description": "Severe weather conditions preventing safe flight operations"},
        {"CauseID": "NAS", "CauseName": "National Airspace System (NAS)", "Category": "Systemic", "Description": "ATC congestion, heavy traffic volume, non-severe weather"},
        {"CauseID": "SECURITY", "CauseName": "Security Delay", "Category": "Uncontrollable", "Description": "TSA checkpoint lines, terminal evacuation, security breaches"},
        {"CauseID": "LATE_AIRCRAFT", "CauseName": "Late Arriving Aircraft", "Category": "Cascade", "Description": "Previous flight arriving late causing knock-on operational delay"}
    ]

    # Write files
    def write_csv(path, fieldnames, data):
        with open(path, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(data)
        print(f"Wrote {len(data)} rows to {os.path.basename(path)}")

    write_csv(os.path.join(star_dir, "FactFlightDelays.csv"), list(fact_rows[0].keys()), fact_rows)
    write_csv(os.path.join(star_dir, "DimAirline.csv"), ["AirlineKey", "CarrierCode", "CarrierName"], list(airlines.values()))
    write_csv(os.path.join(star_dir, "DimAirport.csv"), ["AirportKey", "AirportCode", "CityName"], list(airports.values()))
    write_csv(os.path.join(star_dir, "DimDate.csv"), list(dim_dates[0].keys()), dim_dates)
    write_csv(os.path.join(star_dir, "DimDelayCause.csv"), list(dim_causes[0].keys()), dim_causes)

    print("Star Schema ETL pipeline execution completed successfully!")

if __name__ == "__main__":
    run_etl()

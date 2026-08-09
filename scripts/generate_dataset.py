#!/usr/bin/env python3
"""
Flight Delay Analytics - Raw Dataset Generator
Generates a realistic synthetic flight operational performance dataset spanning 2025-2026.
Features airline performance, delay causes (Carrier, Weather, NAS, Security, Late Aircraft),
routes, distance, and timestamps.
"""

import os
import csv
import random
from datetime import datetime, timedelta

def generate_flight_dataset(output_path, num_records=5000):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    # Major US Carriers
    airlines = [
        {"code": "DL", "name": "Delta Air Lines", "hub": "ATL"},
        {"code": "UA", "name": "United Airlines", "hub": "ORD"},
        {"code": "AA", "name": "American Airlines", "hub": "DFW"},
        {"code": "WN", "name": "Southwest Airlines", "hub": "DAL"},
        {"code": "OO", "name": "SkyWest Airlines", "hub": "DEN"},
        {"code": "B6", "name": "JetBlue Airways", "hub": "JFK"},
        {"code": "AS", "name": "Alaska Airlines", "hub": "SEA"},
    ]
    
    # Top Airports
    airports = [
        {"iata": "ATL", "city": "Atlanta, GA", "name": "Hartsfield-Jackson Atlanta Int'l"},
        {"iata": "ORD", "city": "Chicago, IL", "name": "O'Hare International Airport"},
        {"iata": "DFW", "city": "Dallas/Fort Worth, TX", "name": "Dallas/Fort Worth Int'l"},
        {"iata": "DEN", "city": "Denver, CO", "name": "Denver International Airport"},
        {"iata": "LAX", "city": "Los Angeles, CA", "name": "Los Angeles International"},
        {"iata": "JFK", "city": "New York, NY", "name": "John F. Kennedy Int'l Airport"},
        {"iata": "SFO", "city": "San Francisco, CA", "name": "San Francisco International"},
        {"iata": "SEA", "city": "Seattle, WA", "name": "Seattle-Tacoma International"},
        {"iata": "MIA", "city": "Miami, FL", "name": "Miami International Airport"},
        {"iata": "BOS", "city": "Boston, MA", "name": "Logan International Airport"},
    ]
    
    # Distance lookup approx (miles)
    distance_map = {
        ("ATL", "ORD"): 606, ("ATL", "DFW"): 731, ("ATL", "DEN"): 1199, ("ATL", "LAX"): 1946, ("ATL", "JFK"): 760,
        ("ORD", "DFW"): 802, ("ORD", "DEN"): 888, ("ORD", "LAX"): 1744, ("ORD", "JFK"): 740, ("ORD", "SFO"): 1846,
        ("DFW", "DEN"): 641, ("DFW", "LAX"): 1235, ("DFW", "MIA"): 1121, ("DEN", "LAX"): 862, ("DEN", "SFO"): 967,
        ("JFK", "LAX"): 2475, ("JFK", "SFO"): 2586, ("JFK", "MIA"): 1089, ("SEA", "SFO"): 679, ("BOS", "MIA"): 1258
    }

    start_date = datetime(2025, 1, 1)
    end_date = datetime(2026, 6, 30)
    total_days = (end_date - start_date).days

    random.seed(42) # Reproducible data

    headers = [
        "FlightDate", "CarrierCode", "CarrierName", "FlightNumber",
        "Origin", "OriginCityName", "Dest", "DestCityName",
        "CRSDepTime", "DepTime", "DepDelayMinutes", "DepDel15",
        "CRSArrTime", "ArrTime", "ArrDelayMinutes", "ArrDel15",
        "Cancelled", "CancellationCode", "Diverted",
        "CarrierDelay", "WeatherDelay", "NASDelay", "SecurityDelay", "LateAircraftDelay",
        "FlightDistanceMiles"
    ]

    records = []
    
    for i in range(1, num_records + 1):
        flight_num = f"{random.randint(100, 9999)}"
        airline = random.choice(airlines)
        
        # Pick distinct origin and destination
        origin = random.choice(airports)
        dest = random.choice([a for a in airports if a["iata"] != origin["iata"]])
        
        # Date
        flight_day_offset = random.randint(0, total_days)
        flight_date = start_date + timedelta(days=flight_day_offset)
        
        # Seasonality / Weather multiplier (Winter & Summer have higher delays)
        month = flight_date.month
        weather_risk = 1.4 if month in [12, 1, 2, 6, 7] else 1.0
        
        # Scheduled Dep Time (HHMM)
        dep_hour = random.randint(5, 22)
        dep_minute = random.choice([0, 15, 30, 45])
        crs_dep_dt = flight_date.replace(hour=dep_hour, minute=dep_minute)
        crs_dep_str = crs_dep_dt.strftime("%H%M")

        # Distance & Flight duration
        pair = (origin["iata"], dest["iata"])
        rev_pair = (dest["iata"], origin["iata"])
        dist = distance_map.get(pair, distance_map.get(rev_pair, random.randint(500, 1800)))
        flight_duration_mins = int(dist / 7.5 + 30)
        
        crs_arr_dt = crs_dep_dt + timedelta(minutes=flight_duration_mins)
        crs_arr_str = crs_arr_dt.strftime("%H%M")

        # Status simulation: 80% On Time, 17% Delayed, 2.5% Cancelled, 0.5% Diverted
        status_roll = random.random()
        
        if status_roll < 0.025:
            # Cancelled
            cancelled = 1
            diverted = 0
            canc_code = random.choice(["A", "B", "C"]) # A: Carrier, B: Weather, C: NAS
            dep_delay = 0
            arr_delay = 0
            dep_del15 = 0
            arr_del15 = 0
            dep_time_str = ""
            arr_time_str = ""
            c_delay = w_delay = n_delay = s_delay = l_delay = 0
        elif status_roll < 0.030:
            # Diverted
            cancelled = 0
            diverted = 1
            canc_code = ""
            dep_delay = random.randint(15, 90)
            arr_delay = dep_delay + random.randint(20, 60)
            dep_del15 = 1 if dep_delay >= 15 else 0
            arr_del15 = 1
            dep_time_dt = crs_dep_dt + timedelta(minutes=dep_delay)
            dep_time_str = dep_time_dt.strftime("%H%M")
            arr_time_str = ""
            c_delay = int(arr_delay * 0.4)
            w_delay = 0
            n_delay = int(arr_delay * 0.6)
            s_delay = l_delay = 0
        elif status_roll < 0.20 * weather_risk:
            # Delayed flight (ArrDelay >= 15)
            cancelled = 0
            diverted = 0
            canc_code = ""
            # Delay duration exponential distribution
            arr_delay = int(random.expovariate(1/45) + 15)
            dep_delay = max(0, arr_delay + random.randint(-10, 15))
            dep_del15 = 1 if dep_delay >= 15 else 0
            arr_del15 = 1
            
            dep_time_dt = crs_dep_dt + timedelta(minutes=dep_delay)
            arr_time_dt = crs_arr_dt + timedelta(minutes=arr_delay)
            dep_time_str = dep_time_dt.strftime("%H%M")
            arr_time_str = arr_time_dt.strftime("%H%M")
            
            # Breakdown of delay minutes among 5 causes
            rem = arr_delay
            weights = [0.35, 0.20, 0.25, 0.02, 0.18] # Carrier, Weather, NAS, Security, Late Aircraft
            c_delay = int(rem * weights[0])
            w_delay = int(rem * weights[1])
            n_delay = int(rem * weights[2])
            s_delay = int(rem * weights[3])
            l_delay = rem - (c_delay + w_delay + n_delay + s_delay)
        else:
            # On-Time flight (ArrDelay < 15)
            cancelled = 0
            diverted = 0
            canc_code = ""
            arr_delay = random.randint(-15, 14)
            dep_delay = max(-10, arr_delay + random.randint(-5, 5))
            dep_del15 = 1 if dep_delay >= 15 else 0
            arr_del15 = 0
            
            dep_time_dt = crs_dep_dt + timedelta(minutes=dep_delay)
            arr_time_dt = crs_arr_dt + timedelta(minutes=arr_delay)
            dep_time_str = dep_time_dt.strftime("%H%M")
            arr_time_str = arr_time_dt.strftime("%H%M")
            c_delay = w_delay = n_delay = s_delay = l_delay = 0

        row = [
            flight_date.strftime("%Y-%m-%d"),
            airline["code"],
            airline["name"],
            flight_num,
            origin["iata"],
            origin["city"],
            dest["iata"],
            dest["city"],
            crs_dep_str,
            dep_time_str,
            dep_delay,
            dep_del15,
            crs_arr_str,
            arr_time_str,
            arr_delay,
            arr_del15,
            cancelled,
            canc_code,
            diverted,
            c_delay,
            w_delay,
            n_delay,
            s_delay,
            l_delay,
            dist
        ]
        records.append(row)

    with open(output_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(records)

    print(f"Dataset successfully created at {output_path} with {len(records)} records.")

if __name__ == "__main__":
    target = os.path.join(os.path.dirname(__file__), "..", "data", "raw", "flight_delays_raw.csv")
    generate_flight_dataset(target, 6000)

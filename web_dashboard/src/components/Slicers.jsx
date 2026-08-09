import React from 'react';
import { Filter, Calendar, Building2, MapPin, AlertTriangle } from 'lucide-react';
import { AIRLINES, AIRPORTS } from '../data/flightData';

export default function Slicers({
  selectedAirline,
  setSelectedAirline,
  selectedAirport,
  setSelectedAirport,
  selectedTimePeriod,
  setSelectedTimePeriod,
  minDelayThreshold,
  setMinDelayThreshold
}) {
  return (
    <div className="glass-panel rounded-2xl p-5 mb-6 border border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-semibold text-slate-200">
            Interactive Report Slicers & Context Filters
          </h2>
        </div>
        <span className="text-xs text-slate-400">
          Simulating Power BI Power Query & Slicer Context
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Airline Slicer */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-400 mb-1.5">
            <Building2 className="w-3.5 h-3.5 text-indigo-400" />
            Carrier / Airline Slicer
          </label>
          <select
            value={selectedAirline}
            onChange={(e) => setSelectedAirline(e.target.value)}
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
          >
            {AIRLINES.map((a) => (
              <option key={a.code} value={a.code}>
                {a.name} {a.hub ? `(Hub: ${a.hub})` : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Airport Origin Slicer */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-400 mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-indigo-400" />
            Origin Airport Slicer
          </label>
          <select
            value={selectedAirport}
            onChange={(e) => setSelectedAirport(e.target.value)}
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
          >
            {AIRPORTS.map((ap) => (
              <option key={ap.code} value={ap.code}>
                {ap.code === 'ALL' ? 'All Origin Airports' : `${ap.code} - ${ap.city}`}
              </option>
            ))}
          </select>
        </div>

        {/* Time Period Slicer */}
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-slate-400 mb-1.5">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            Reporting Time Period
          </label>
          <select
            value={selectedTimePeriod}
            onChange={(e) => setSelectedTimePeriod(e.target.value)}
            className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
          >
            <option value="ALL">Full Period (2025 - 2026)</option>
            <option value="2025">Calendar Year 2025</option>
            <option value="2026">Calendar Year 2026 (YTD)</option>
            <option value="SUMMER">Summer Peak (Jun - Aug)</option>
            <option value="WINTER">Winter Weather (Dec - Feb)</option>
          </select>
        </div>

        {/* Delay Severity Threshold */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <AlertTriangle className="w-3.5 h-3.5 text-indigo-400" />
              Min Delay Filter
            </label>
            <span className="text-xs font-mono text-indigo-400 font-semibold">
              ≥ {minDelayThreshold} mins
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="60"
            step="5"
            value={minDelayThreshold}
            onChange={(e) => setMinDelayThreshold(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>
      </div>
    </div>
  );
}

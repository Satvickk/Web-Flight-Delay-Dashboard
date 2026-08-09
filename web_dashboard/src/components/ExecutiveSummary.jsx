import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { TrendingUp, Clock, AlertCircle, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { MONTHLY_TRENDS, DELAY_CAUSES } from '../data/flightData';

export default function ExecutiveSummary({ filters }) {
  // Filter monthly trends based on time period
  const filteredTrends = MONTHLY_TRENDS.filter(t => {
    if (filters.timePeriod === '2025') return t.month.includes('25');
    if (filters.timePeriod === '2026') return t.month.includes('26');
    if (filters.timePeriod === 'SUMMER') return t.month.includes('Jun') || t.month.includes('Jul') || t.month.includes('Aug');
    if (filters.timePeriod === 'WINTER') return t.month.includes('Dec') || t.month.includes('Jan') || t.month.includes('Feb');
    return true;
  });

  // Calculate aggregated metrics
  const totalOps = filteredTrends.reduce((acc, curr) => acc + curr.totalFlights, 0);
  const totalDelayed = filteredTrends.reduce((acc, curr) => acc + curr.delayedFlights, 0);
  const avgOnTime = (filteredTrends.reduce((acc, curr) => acc + curr.onTimePct, 0) / filteredTrends.length).toFixed(1);
  const avgDepDelay = (filteredTrends.reduce((acc, curr) => acc + curr.depDelay, 0) / filteredTrends.length).toFixed(1);
  const avgArrDelay = (filteredTrends.reduce((acc, curr) => acc + curr.arrDelay, 0) / filteredTrends.length).toFixed(1);

  // Cause Breakdown Data
  const causeData = [
    { name: "Carrier Controllable", value: 38, color: "#6366f1" },
    { name: "Late Arriving Aircraft", value: 27, color: "#ec4899" },
    { name: "Airspace System (NAS)", value: 21, color: "#3b82f6" },
    { name: "Extreme Weather", value: 12, color: "#eab308" },
    { name: "Security Issue", value: 2, color: "#10b981" },
  ];

  return (
    <div className="space-y-6">
      {/* Leadership Executive Summary Banner */}
      <div className="glass-panel p-5 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-slate-900/80 to-slate-950 border border-indigo-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-100">
              Executive Operational Insights & DAX Context Summary
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Overall On-Time Performance is tracking at <span className="text-indigo-300 font-bold">{avgOnTime}%</span> across {totalOps.toLocaleString()} flights. Primary driver of delay duration is <span className="text-amber-300 font-semibold">Carrier Maintenance & Late Aircraft Cascading</span> (65% combined delay share).
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
          <Clock className="w-3.5 h-3.5 text-indigo-400" />
          Target On-Time Goal: ≥ 85.0%
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* On-Time % Card */}
        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-slate-400">On-Time Flight %</span>
            <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${Number(avgOnTime) >= 85 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
              {Number(avgOnTime) >= 85 ? 'Target Met' : 'Below Target'}
            </span>
          </div>
          <div className="text-2xl font-extrabold text-white tracking-tight font-mono">
            {avgOnTime}%
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-2 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            +1.8% vs Prior Month
          </div>
        </div>

        {/* Avg Departure Delay Card */}
        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-slate-400">Avg Departure Delay</span>
            <Clock className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-extrabold text-white tracking-tight font-mono">
            {avgDepDelay} <span className="text-xs font-normal text-slate-400">mins</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            FAA Departure Benchmark: 15m
          </div>
        </div>

        {/* Avg Arrival Delay Card */}
        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-slate-400">Avg Arrival Delay</span>
            <AlertCircle className="w-4 h-4 text-pink-400" />
          </div>
          <div className="text-2xl font-extrabold text-white tracking-tight font-mono">
            {avgArrDelay} <span className="text-xs font-normal text-slate-400">mins</span>
          </div>
          <div className="text-[11px] text-pink-400 mt-2 font-medium">
            +1.2m vs Scheduled Gate Time
          </div>
        </div>

        {/* Total Operations Card */}
        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-slate-400">Total Operations</span>
            <span className="text-xs font-mono text-slate-400">Fact Count</span>
          </div>
          <div className="text-2xl font-extrabold text-white tracking-tight font-mono">
            {totalOps.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-400 mt-2">
            Non-cancelled flight legs
          </div>
        </div>

        {/* Delayed Flights Count Card */}
        <div className="glass-card rounded-2xl p-4 border border-slate-800">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-slate-400">Delayed Flights (≥15m)</span>
            <ShieldAlert className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-extrabold text-amber-300 tracking-tight font-mono">
            {totalDelayed.toLocaleString()}
          </div>
          <div className="text-[11px] text-amber-400 mt-2 font-medium">
            {((totalDelayed / totalOps) * 100).toFixed(1)}% Delay Rate
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Delay Trend Analysis Line/Area Chart (2 cols) */}
        <div className="glass-panel p-5 rounded-2xl lg:col-span-2 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-200">
                Delay Trend Analysis (Monthly On-Time % vs Avg Delay Mins)
              </h3>
              <p className="text-xs text-slate-400">
                Evaluates seasonality spikes during Winter (Dec/Jan) & Summer Peak (Jun/Jul)
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-medium">
              <span className="flex items-center gap-1.5 text-indigo-400">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block"></span> On-Time %
              </span>
              <span className="flex items-center gap-1.5 text-pink-400">
                <span className="w-2.5 h-2.5 rounded-full bg-pink-500 inline-block"></span> Arr Delay (mins)
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorOnTime" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorArrDelay" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis yAxisId="left" stroke="#94a3b8" fontSize={11} domain={[60, 100]} unit="%" tickLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={11} domain={[0, 40]} unit="m" tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#f8fafc' }}
                />
                <Area yAxisId="left" type="monotone" dataKey="onTimePct" name="On-Time %" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorOnTime)" />
                <Area yAxisId="right" type="monotone" dataKey="arrDelay" name="Arrival Delay (mins)" stroke="#ec4899" strokeWidth={2} fillOpacity={1} fill="url(#colorArrDelay)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Delay Cause Breakdown Donut Chart (1 col) */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-200 mb-1">
              Delay Cause Breakdown DAX Share %
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Proportional attribution of total operational delay minutes
            </p>

            <div className="h-52 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={causeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {causeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#f8fafc' }}
                    formatter={(value) => [`${value}% Share`, 'Attribution']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Cause Legend List */}
          <div className="space-y-2 mt-2 pt-3 border-t border-slate-800">
            {causeData.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }}></span>
                  <span className="text-slate-300 font-medium">{c.name}</span>
                </div>
                <span className="font-mono font-bold text-slate-200">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

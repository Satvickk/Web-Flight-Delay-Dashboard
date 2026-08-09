import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Search, ArrowUpDown, ShieldAlert, CheckCircle, Navigation } from 'lucide-react';
import { ROUTE_PERFORMANCE, AIRLINES } from '../data/flightData';

export default function RoutePerformance({ filters }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('avgDelay');
  const [sortOrder, setSortOrder] = useState('desc');

  // Filter routes based on slicer context
  let routes = ROUTE_PERFORMANCE.filter((r) => {
    if (filters.airline !== 'ALL' && r.carrier !== filters.airline) return false;
    if (filters.airport !== 'ALL' && !r.route.includes(filters.airport)) return false;
    if (searchQuery && !r.route.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Sort routes
  routes.sort((a, b) => {
    let valA = a[sortField];
    let valB = b[sortField];
    if (typeof valA === 'string') {
      return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return sortOrder === 'asc' ? valA - valB : valB - valA;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  // Top 10 worst routes for chart
  const top10ChartData = [...routes].sort((a, b) => b.avgDelay - a.avgDelay).slice(0, 8);

  return (
    <div className="space-y-6">
      {/* Route Performance Top Delayed Chart */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-200">
              Top Bottleneck Routes by Average Arrival Delay (Minutes)
            </h3>
            <p className="text-xs text-slate-400">
              Surfaces high-delay flight corridors for operational routing optimization
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">
            <Navigation className="w-3.5 h-3.5" />
            Ranked by DAX Rank Measure
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={top10ChartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} horizontal={false} />
              <XAxis type="number" stroke="#94a3b8" fontSize={11} unit="m" tickLine={false} />
              <YAxis dataKey="route" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} width={80} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#f8fafc' }}
                formatter={(val) => [`${val} mins`, 'Avg Arrival Delay']}
              />
              <Bar dataKey="avgDelay" radius={[0, 8, 8, 0]}>
                {top10ChartData.map((entry, index) => (
                  <Cell key={`bar-${index}`} fill={entry.avgDelay > 22 ? '#ec4899' : entry.avgDelay > 18 ? '#f59e0b' : '#6366f1'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Operational Performance Matrix Table */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-200">
              Operational Performance Matrix (Route & Carrier Level)
            </h3>
            <p className="text-xs text-slate-400">
              Drill-down view mirroring executive matrix visual in Power BI
            </p>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search route (e.g. JFK-LAX)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900/90 border border-slate-700/80 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-64"
            />
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/80 text-xs font-semibold text-slate-400 border-b border-slate-800">
                <th className="p-3 cursor-pointer hover:text-slate-200" onClick={() => handleSort('route')}>
                  <div className="flex items-center gap-1">Route <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-3 cursor-pointer hover:text-slate-200" onClick={() => handleSort('carrier')}>
                  <div className="flex items-center gap-1">Carrier <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-3 cursor-pointer hover:text-slate-200" onClick={() => handleSort('distance')}>
                  <div className="flex items-center gap-1">Distance (Mi) <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-3 cursor-pointer hover:text-slate-200" onClick={() => handleSort('totalFlights')}>
                  <div className="flex items-center gap-1">Total Flights <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-3 cursor-pointer hover:text-slate-200" onClick={() => handleSort('onTimePct')}>
                  <div className="flex items-center gap-1">On-Time % <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-3 cursor-pointer hover:text-slate-200" onClick={() => handleSort('avgDelay')}>
                  <div className="flex items-center gap-1">Avg Delay <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="p-3">Status Severity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs">
              {routes.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-6 text-center text-slate-400">
                    No flight routes match the selected slicer criteria.
                  </td>
                </tr>
              ) : (
                routes.map((r, idx) => {
                  const airlineObj = AIRLINES.find(a => a.code === r.carrier);
                  return (
                    <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-3 font-mono font-bold text-indigo-300">{r.route}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-semibold font-mono">
                          {r.carrier}
                        </span>
                        <span className="ml-2 text-slate-400 text-[11px] hidden lg:inline">{airlineObj?.name}</span>
                      </td>
                      <td className="p-3 font-mono text-slate-300">{r.distance.toLocaleString()} mi</td>
                      <td className="p-3 font-mono text-slate-300">{r.totalFlights.toLocaleString()}</td>
                      <td className="p-3 font-mono font-bold text-slate-100">{r.onTimePct}%</td>
                      <td className="p-3 font-mono font-bold text-pink-400">{r.avgDelay}m</td>
                      <td className="p-3">
                        {r.avgDelay > 24 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-pink-500/10 text-pink-400 border border-pink-500/20">
                            <ShieldAlert className="w-3 h-3" /> High Delay Risk
                          </span>
                        ) : r.avgDelay > 18 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            Moderate Delay
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            <CheckCircle className="w-3 h-3" /> Optimal Performance
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

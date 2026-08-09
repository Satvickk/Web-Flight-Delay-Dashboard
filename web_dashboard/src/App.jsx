import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Slicers from './components/Slicers';
import ExecutiveSummary from './components/ExecutiveSummary';
import RoutePerformance from './components/RoutePerformance';
import DaxViewer from './components/DaxViewer';

export default function App() {
  const [activeTab, setActiveTab] = useState('executive');
  
  // Slicer States
  const [selectedAirline, setSelectedAirline] = useState('ALL');
  const [selectedAirport, setSelectedAirport] = useState('ALL');
  const [selectedTimePeriod, setSelectedTimePeriod] = useState('ALL');
  const [minDelayThreshold, setMinDelayThreshold] = useState(15);

  const activeFiltersCount = 
    (selectedAirline !== 'ALL' ? 1 : 0) +
    (selectedAirport !== 'ALL' ? 1 : 0) +
    (selectedTimePeriod !== 'ALL' ? 1 : 0) +
    (minDelayThreshold !== 15 ? 1 : 0);

  const resetFilters = () => {
    setSelectedAirline('ALL');
    setSelectedAirport('ALL');
    setSelectedTimePeriod('ALL');
    setMinDelayThreshold(15);
  };

  const slicerContext = {
    airline: selectedAirline,
    airport: selectedAirport,
    timePeriod: selectedTimePeriod,
    threshold: minDelayThreshold,
  };

  return (
    <div className="min-h-screen pb-12">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeFiltersCount={activeFiltersCount}
        resetFilters={resetFilters}
      />

      <main className="max-w-7xl mx-auto px-6">
        <Slicers
          selectedAirline={selectedAirline}
          setSelectedAirline={setSelectedAirline}
          selectedAirport={selectedAirport}
          setSelectedAirport={setSelectedAirport}
          selectedTimePeriod={selectedTimePeriod}
          setSelectedTimePeriod={setSelectedTimePeriod}
          minDelayThreshold={minDelayThreshold}
          setMinDelayThreshold={setMinDelayThreshold}
        />

        {activeTab === 'executive' && <ExecutiveSummary filters={slicerContext} />}
        {activeTab === 'routes' && <RoutePerformance filters={slicerContext} />}
        {activeTab === 'dax' && <DaxViewer />}
      </main>

      <footer className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-400">
        <p>
          Flight Delay Analytics Reporting Project • Built with Power BI Project (.pbip), DAX, Star Schema, React & Tailwind CSS
        </p>
      </footer>
    </div>
  );
}

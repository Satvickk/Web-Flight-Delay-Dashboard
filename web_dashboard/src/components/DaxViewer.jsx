import React, { useState } from 'react';
import { Code2, Copy, Check, Info } from 'lucide-react';
import { DAX_MEASURES } from '../data/flightData';

export default function DaxViewer() {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="glass-panel p-5 rounded-2xl border border-slate-800">
        <div className="flex items-start gap-3">
          <div className="p-3 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            <Code2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">
              Power BI DAX Measures & Analytical Formulas
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Production DAX measure definitions built into the Tabular Model (<span className="font-mono text-indigo-300">model.bim</span>). Includes filter-context overrides, dynamic aggregations, and safe error handling.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DAX_MEASURES.map((item, idx) => (
          <div key={idx} className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-bold text-slate-200">{item.name}</h4>
                </div>
                <button
                  onClick={() => handleCopy(item.dax, idx)}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-indigo-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg transition-colors"
                >
                  {copiedIndex === idx ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy DAX</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 my-3 font-mono text-xs text-indigo-200 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                {item.dax}
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800/60 mt-2">
              <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <span>{item.desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


import React from 'react';
import { AllocationVisualizerData } from '../types';

interface Props {
  data: AllocationVisualizerData;
}

export const CapitalAllocationVisualizer: React.FC<Props> = ({ data }) => {
  const items = [
    { label: 'AsterDEX Earn', value: data.asterDEXEarn, color: 'bg-emerald-500', desc: 'Yield Anchor' },
    { label: 'LPs', value: data.lps, color: 'bg-blue-500', desc: 'Volatility Sensitive' },
    { label: 'Farms', value: data.farms, color: 'bg-indigo-500', desc: 'Excess Return' },
    { label: 'Buffer', value: data.buffer, color: 'bg-slate-400', desc: 'Strategy Reserve' }
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-8">
      <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-8">Capital Allocation Visualizer</h3>
      
      <div className="flex h-4 w-full rounded-full overflow-hidden bg-slate-100 mb-8">
        {items.map(item => (
          <div 
            key={item.label}
            className={`${item.color} transition-all duration-1000`}
            style={{ width: `${item.value}%` }}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {items.map(item => (
          <div key={item.label}>
            <div className="flex items-center gap-2 mb-1">
              <div className={`h-2 w-2 rounded-full ${item.color}`} />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
            </div>
            <p className="text-2xl font-black text-slate-900 mono">{item.value}%</p>
            <p className="text-[10px] font-bold text-slate-400 italic mt-1">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

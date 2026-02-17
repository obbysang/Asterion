
import React from 'react';
import { AllocationData } from '../types';
import { ChevronRight } from 'lucide-react';

interface Props {
  allocations: AllocationData[];
}

export const BreakdownTable: React.FC<Props> = ({ allocations }) => {
  return (
    <div className="mt-12">
      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-tight mb-4">Breakdown</h3>
      <div className="w-full">
        <div className="grid grid-cols-6 px-4 py-2 border-b border-slate-50">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Strategy/Vault</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase text-right">Amount</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase text-right">Value</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase text-center">Allocation</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase text-right">Base Price</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase text-right"></span>
        </div>
        <div className="divide-y divide-slate-50">
          {allocations.map((item) => (
            <div key={item.name} className="grid grid-cols-6 px-4 py-4 items-center hover:bg-slate-50 transition-colors cursor-pointer group rounded-lg">
              <div className="flex items-center gap-3">
                 <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-900">
                    {item.symbol[0]}
                 </div>
                 <div>
                    <p className="text-xs font-bold text-slate-900">{item.name}</p>
                    <p className="text-[10px] font-medium text-slate-400">{item.symbol}</p>
                 </div>
              </div>
              <p className="text-xs font-bold text-slate-900 text-right">{item.amount}</p>
              <p className="text-xs font-bold text-slate-900 text-right">
                ${(parseFloat(item.amount.replace(/,/g, '')) * (parseFloat(item.price.replace('$', '')) || 1)).toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
              <div className="flex flex-col items-center gap-1">
                 <p className="text-xs font-bold text-slate-400">{item.value}%</p>
                 <div className="w-24 h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-900" style={{ width: `${item.value}%` }}></div>
                 </div>
              </div>
              <p className="text-xs font-bold text-slate-900 text-right">{item.price}</p>
              <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                 <ChevronRight size={16} className="text-slate-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

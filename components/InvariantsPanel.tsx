
import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';
import { INVARIANTS } from '../constants';

export const InvariantsPanel: React.FC = () => {
  return (
    <div className="mt-8 p-6 bg-slate-900 rounded-3xl text-white">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
          <ShieldCheck size={16} /> Protocol Invariants
        </h3>
        <Info size={14} className="text-slate-600 cursor-pointer" />
      </div>
      <div className="space-y-4">
        {INVARIANTS.map(inv => (
          <div key={inv.id} className="group cursor-help">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-300">{inv.label}</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">STATUS: {inv.status}</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1 font-medium leading-relaxed group-hover:text-slate-400 transition-colors">
              {inv.description}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-slate-800">
        <div className="flex items-center gap-2 text-[9px] font-black text-slate-500 italic">
          <div className="h-1 w-1 rounded-full bg-emerald-500"></div>
          AUDITED & IMMUTABLE BYTECODE VERIFIED
        </div>
      </div>
    </div>
  );
};


import React from 'react';
import { RiskTransparencyData } from '../types';
import { AlertCircle, ShieldAlert, BarChart3 } from 'lucide-react';

interface Props {
  data: RiskTransparencyData;
}

export const RiskTransparencyPanel: React.FC<Props> = ({ data }) => {
  return (
    <div className="space-y-8">
      {/* Volatility Signals */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <BarChart3 size={18} className="text-slate-900" />
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">Volatility Signals</h3>
        </div>
        <div className="space-y-4">
          {data.volatilitySignals.map(sig => (
            <div key={sig.label} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-xs font-bold text-slate-600">{sig.label}</span>
              <div className="flex items-center gap-3">
                <span className="text-xs font-black text-slate-900 mono">{sig.value}</span>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                  sig.status === 'Normal' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {sig.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Constraints & Invariants */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white">
        <div className="flex items-center gap-3 mb-8">
          <ShieldAlert size={18} className="text-emerald-400" />
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">System Invariants</h3>
        </div>
        <div className="space-y-6">
          {data.strategyInvariants.map(inv => (
            <div key={inv.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-black uppercase tracking-tighter text-slate-300">{inv.label}</span>
                <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">STATUS: {inv.status}</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                {inv.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-8 border-t border-slate-800">
          <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Allocation Constraints</h4>
          <div className="grid grid-cols-3 gap-4">
            {data.allocationConstraints.map(con => (
              <div key={con.label}>
                <p className="text-[9px] font-bold text-slate-600 uppercase mb-1">{con.label}</p>
                <p className="text-xs font-black text-slate-300 mono">{con.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

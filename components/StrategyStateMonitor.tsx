
import React from 'react';
import { StrategyState } from '../types';
import { Clock, Terminal } from 'lucide-react';

interface Props {
  currentState: StrategyState;
  lastExecution: string;
}

export const StrategyStateMonitor: React.FC<Props> = ({ currentState, lastExecution }) => {
  const states = [
    { name: StrategyState.ANCHOR, desc: 'Earn Focus' },
    { name: StrategyState.GROWTH, desc: 'Yield Stacking' },
    { name: StrategyState.VOLATILITY, desc: 'Defensive Unwind' },
    { name: StrategyState.RECOVERY, desc: 'Redeployment' }
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Terminal size={18} className="text-slate-900" />
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">Strategy State Monitor</h3>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <Clock size={12} />
          Last Execution: <span className="text-slate-900 mono">{lastExecution}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        {states.map((s, idx) => {
          const isActive = s.name === currentState;
          return (
            <div 
              key={s.name} 
              className={`relative p-5 rounded-2xl border transition-all ${
                isActive 
                ? 'bg-slate-900 text-white border-slate-900 shadow-xl scale-[1.02]' 
                : 'bg-slate-50 text-slate-400 border-slate-100'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-black uppercase tracking-tight">{s.name}</p>
                {isActive && <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></div>}
              </div>
              <p className="text-[11px] font-bold leading-tight">{s.desc}</p>
              <div className="mt-4 h-1 w-full bg-slate-200/20 rounded-full overflow-hidden">
                {isActive && <div className="h-full bg-emerald-400 w-full animate-pulse"></div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

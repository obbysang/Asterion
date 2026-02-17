
import React from 'react';
import { StrategyState } from '../types';

interface Props {
  state: StrategyState;
}

export const StateBadge: React.FC<Props> = ({ state }) => {
  const getStyles = () => {
    switch (state) {
      case StrategyState.ANCHOR:
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case StrategyState.GROWTH:
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case StrategyState.VOLATILITY:
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case StrategyState.RECOVERY:
        return 'bg-violet-50 text-violet-700 border-violet-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className={`flex items-center gap-2 rounded-full border px-3 py-1 ${getStyles()}`}>
      <div className={`h-1.5 w-1.5 animate-pulse rounded-full ${state === StrategyState.GROWTH ? 'bg-emerald-500' : 'bg-current'}`} />
      <span className="text-[10px] font-bold uppercase tracking-widest">{state}</span>
    </div>
  );
};

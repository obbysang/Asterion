
import React from 'react';
import { RiskMetrics } from '../types';

interface Props {
  metrics: RiskMetrics;
  yieldEarned: string;
}

export const RiskPanel: React.FC<Props> = ({ metrics, yieldEarned }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-400 text-center md:text-left">Risk & Performance</h3>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <RiskItem label="Market Volatility" value={metrics.marketVolatility} status={metrics.marketVolatility === 'Low' ? 'safe' : 'warn'} />
          <RiskItem label="IL Exposure" value={metrics.ilRisk} status="safe" />
          <RiskItem label="Protocol Uptime" value={metrics.uptime} status="safe" />
        </div>
        <div className="flex flex-col items-center justify-center rounded-lg bg-slate-50 p-6 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Total Yield Accrued</p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">${yieldEarned}</p>
          <p className="mt-1 text-[10px] font-medium text-slate-400 italic">Net of all operational costs</p>
        </div>
      </div>
    </div>
  );
};

const RiskItem: React.FC<{ label: string; value: string; status: 'safe' | 'warn' | 'crit' }> = ({ label, value, status }) => (
  <div className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0">
    <span className="text-xs font-medium text-slate-500">{label}</span>
    <div className="flex items-center gap-2">
      <div className={`h-1.5 w-1.5 rounded-full ${status === 'safe' ? 'bg-emerald-500' : status === 'warn' ? 'bg-amber-500' : 'bg-red-500'}`} />
      <span className="text-xs font-semibold text-slate-900">{value}</span>
    </div>
  </div>
);


import React from 'react';
import { VaultStats } from '../types';

interface VaultCardProps {
  stats: VaultStats;
}

export const VaultCard: React.FC<VaultCardProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
      <StatItem label="Total Value Locked" value={`$${stats.totalBalance}`} />
      <StatItem label="Vault Shares" value={stats.shareBalance} isMono />
      <StatItem label="Withdrawable" value={`$${stats.withdrawableAmount}`} />
      <StatItem label="Current APY" value={stats.currentAPY} isHighlight />
    </div>
  );
};

const StatItem: React.FC<{ label: string; value: string; isMono?: boolean; isHighlight?: boolean }> = ({ 
  label, value, isMono, isHighlight 
}) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-sm">
    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
    <p className={`mt-2 text-2xl font-semibold ${isMono ? 'mono text-xl' : ''} ${isHighlight ? 'text-emerald-600' : 'text-slate-900'}`}>
      {value}
    </p>
  </div>
);

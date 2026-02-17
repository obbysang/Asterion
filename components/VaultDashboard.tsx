
import React from 'react';
import { VaultDashboardData } from '../types';
import { Wallet, Landmark, ArrowUpRight } from 'lucide-react';

interface Props {
  data: VaultDashboardData;
}

export const VaultDashboard: React.FC<Props> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <StatBox label="User Deposits" value={data.userDeposits} icon={<Wallet size={16} />} />
      <StatBox label="Share Balance" value={data.shareBalance} icon={<Landmark size={16} />} isMono />
      <StatBox label="Withdrawable" value={data.withdrawableAmount} icon={<ArrowUpRight size={16} />} />
      <StatBox label="Historical Yield" value={data.historicalYield} isHighlight />
    </div>
  );
};

const StatBox: React.FC<{ label: string; value: string; icon?: React.ReactNode; isMono?: boolean; isHighlight?: boolean }> = ({ 
  label, value, icon, isMono, isHighlight 
}) => (
  <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-sm transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
      <div className="text-slate-200">{icon}</div>
    </div>
    <p className={`text-xl font-black ${isMono ? 'mono' : ''} ${isHighlight ? 'text-emerald-600' : 'text-slate-900'}`}>
      {value}
    </p>
  </div>
);

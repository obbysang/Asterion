
import React from 'react';
import { Database, Brain, Zap, Shield } from 'lucide-react';
import { KERNEL_DATA } from '../constants';

export const ArchitecturePanel: React.FC = () => {
  return (
    <div className="mt-12 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-200">
      <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
        <Database size={24} /> System Architecture Overview
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <LayerItem 
          icon={<Shield size={20} />} 
          title="A. Vault Layer" 
          desc="ERC-4626 Capital Ownership"
          details="Handles deposits, shares, and non-custodial storage."
        />
        <LayerItem 
          icon={<Zap size={20} />} 
          title="B. Anchor Layer" 
          desc="AsterDEX Earn Core"
          details="Primary yield engine and volatility buffer."
        />
        <LayerItem 
          icon={<Zap size={20} />} 
          title="C. Execution Layer" 
          desc="Atomic Actions"
          details="LP management, farming, and rebalancing."
        />
        <LayerItem 
          icon={<Brain size={20} />} 
          title="D. Decision Kernel" 
          desc="Pure Logic Brain"
          details="Deterministic allocation decision engine."
        />
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Kernel Inputs (On-Chain Only)</h4>
          <div className="space-y-2">
            {KERNEL_DATA.inputs.map(input => (
              <div key={input.label} className="flex justify-between p-3 bg-white rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-500">{input.label}</span>
                <span className="text-xs font-black text-slate-900 mono">{input.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Kernel Strategic Outputs</h4>
          <div className="space-y-2">
            {KERNEL_DATA.outputs.map(output => (
              <div key={output.label} className="flex justify-between p-3 bg-slate-900 text-white rounded-xl shadow-lg shadow-slate-200">
                <span className="text-xs font-bold opacity-60">{output.label}</span>
                <span className="text-xs font-black mono">{output.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const LayerItem: React.FC<{ icon: React.ReactNode; title: string; desc: string; details: string }> = ({ icon, title, desc, details }) => (
  <div className="p-6 bg-white rounded-3xl border border-slate-100 hover:shadow-md transition-shadow">
    <div className="h-10 w-10 bg-slate-900 text-white rounded-xl flex items-center justify-center mb-4">
      {icon}
    </div>
    <h4 className="text-sm font-black text-slate-900">{title}</h4>
    <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">{desc}</p>
    <p className="text-xs text-slate-600 mt-3 leading-relaxed">{details}</p>
  </div>
);

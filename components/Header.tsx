
import React from 'react';
import { Cpu, Bell, Plus } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <div className="flex items-center justify-between mb-12 w-full">
      <div className="flex items-center gap-12">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-sm bg-slate-900 text-white">
            <Cpu size={14} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">Asterion.ai</span>
        </div>
        <nav className="flex items-center gap-8">
          <a href="#" className="text-sm font-bold border-b-2 border-slate-900 pb-1 px-1">Dashboard</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-slate-600 px-1">My portfolio</a>
        </nav>
      </div>
      
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-6">
          <button className="text-sm font-semibold text-slate-900 hover:opacity-70 transition-opacity">Saved</button>
          <button className="text-sm font-semibold text-slate-900 hover:opacity-70 transition-opacity">Lists</button>
          <button className="flex items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold hover:bg-slate-200 transition-all">
            Generate <Plus size={16} />
          </button>
        </div>
        <div className="flex items-center gap-4 border-l border-slate-100 pl-8">
          <div className="relative cursor-pointer mr-4">
            <Bell size={20} className="text-slate-900" />
            <div className="absolute -top-0.5 -right-0.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></div>
          </div>
          
          {/* WalletConnect Button */}
          <appkit-button />
        </div>
      </div>
    </div>
  );
};


import React from 'react';
import { AllocationData } from '../types';
import { ShieldAlert, Info } from 'lucide-react';

interface Props {
  allocations: AllocationData[];
}

export const AllocationMosaic: React.FC<Props> = ({ allocations }) => {
  return (
    <div className="w-[480px]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-bold text-slate-900">Allocation</h3>
      </div>
      <div className="grid grid-cols-2 gap-3 h-full">
        {/* First large cyan tile */}
        <div className="col-span-1 h-56 rounded-3xl bg-[#00f0ff] p-5 flex flex-col justify-between transition-all hover:scale-[1.02] cursor-pointer">
           <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-slate-900 flex items-center justify-center text-[10px] text-white font-black">B</div>
              <span className="text-[11px] font-bold text-slate-900 uppercase">AsterDEX Earn <span className="opacity-50">AE</span></span>
           </div>
           <div>
              <p className="text-xl font-bold text-slate-900">0.264</p>
              <p className="text-[11px] font-bold text-slate-900/60">19.62%</p>
           </div>
        </div>

        {/* Small tiles on right of large one */}
        <div className="col-span-1 grid grid-rows-2 gap-3">
          <div className="bg-slate-50 rounded-3xl p-5 flex flex-col justify-between hover:bg-slate-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-2">
               <div className="h-6 w-6 rounded-full bg-slate-900 flex items-center justify-center text-[8px] text-white font-black">C</div>
               <span className="text-[10px] font-bold text-slate-400 uppercase">PancakeSwap <span className="opacity-40">CAKE</span></span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">21,390 <span className="text-[10px] text-slate-400 ml-1">16.10%</span></p>
            </div>
          </div>
          <div className="bg-slate-50 rounded-3xl p-5 flex flex-col justify-between hover:bg-slate-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-2">
               <div className="h-6 w-6 rounded-full bg-slate-900 flex items-center justify-center text-[8px] text-white font-black">A</div>
               <span className="text-[10px] font-bold text-slate-400 uppercase">Venus <span className="opacity-40">VNS</span></span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">44,351 <span className="text-[10px] text-slate-400 ml-1">11.66%</span></p>
            </div>
          </div>
        </div>

        {/* Second large cyan tile below */}
        <div className="col-span-1 h-56 rounded-3xl bg-[#00f0ff] p-5 flex flex-col justify-between transition-all hover:scale-[1.02] cursor-pointer">
           <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-slate-900 flex items-center justify-center text-[10px] text-white font-black">E</div>
              <span className="text-[11px] font-bold text-slate-900 uppercase">Strategy Buffer <span className="opacity-50">BUF</span></span>
           </div>
           <div>
              <p className="text-xl font-bold text-slate-900">3.05</p>
              <p className="text-[11px] font-bold text-slate-900/60">12.28%</p>
           </div>
        </div>

        {/* Small warning/other tiles */}
        <div className="col-span-1 grid grid-rows-2 gap-3">
           <div className="bg-slate-50 rounded-3xl p-5 flex flex-col justify-between border border-slate-100 hover:bg-slate-100 transition-colors cursor-pointer">
            <div className="flex items-center gap-2">
               <div className="h-6 w-6 rounded-full bg-slate-900 flex items-center justify-center text-[8px] text-white font-black">P</div>
               <span className="text-[10px] font-bold text-slate-400 uppercase">Polkadot <span className="opacity-40">DOT</span></span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">1,096 <span className="text-[10px] text-slate-400 ml-1">11.24%</span></p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
             <div className="bg-slate-50 rounded-2xl p-3 flex flex-col justify-between border border-red-100 hover:bg-red-50 transition-colors cursor-pointer relative">
               <ShieldAlert size={12} className="text-red-500 absolute top-2 right-2" />
               <div className="h-5 w-5 rounded-full bg-slate-900 flex items-center justify-center text-[6px] text-white font-black">P</div>
               <p className="text-[9px] font-black text-slate-900 mt-1">POWR</p>
               <p className="text-[8px] font-bold text-slate-400">10.9%</p>
             </div>
             <div className="bg-slate-50 rounded-2xl p-3 flex flex-col justify-between border border-red-100 hover:bg-red-50 transition-colors cursor-pointer relative">
               <ShieldAlert size={12} className="text-red-500 absolute top-2 right-2" />
               <div className="h-5 w-5 rounded-full bg-slate-900 flex items-center justify-center text-[6px] text-white font-black">S</div>
               <p className="text-[9px] font-black text-slate-900 mt-1">SLR</p>
               <p className="text-[8px] font-bold text-slate-400">9.6%</p>
             </div>
             <div className="bg-slate-50 rounded-2xl p-3 flex flex-col justify-between border border-slate-100 hover:bg-slate-100 transition-colors cursor-pointer">
               <div className="h-5 w-5 rounded-full bg-slate-900 flex items-center justify-center text-[6px] text-white font-black">L</div>
               <p className="text-[9px] font-black text-slate-900 mt-1">LINK</p>
               <p className="text-[8px] font-bold text-slate-400">8.5%</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

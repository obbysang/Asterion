
import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { ChartPoint, VaultStats } from '../types';
import { TrendingUp, ChevronDown, MousePointer2 } from 'lucide-react';

interface Props {
  data: ChartPoint[];
  stats: VaultStats;
}

export const PerformanceChart: React.FC<Props> = ({ data, stats }) => {
  return (
    <div className="flex-1 pr-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-slate-900 mb-2">Evaluation</h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total assets</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-5xl font-bold text-slate-900 tracking-tight">${stats.totalAssets.split('.')[0]}</span>
            <span className="text-2xl font-semibold text-slate-900">.{stats.totalAssets.split('.')[1]}</span>
            <div className="flex items-center gap-1 bg-emerald-400 text-slate-900 px-2.5 py-1 rounded-md text-xs font-black ml-3">
              <TrendingUp size={14} strokeWidth={3} />
              {stats.changePercent}
            </div>
            <span className="text-xs font-black text-emerald-500 ml-1">${stats.changeValue}</span>
          </div>
          <div className="mt-4 flex items-center gap-1 text-xs font-black text-amber-500 bg-amber-50 px-3 py-1 rounded-full w-fit">
            Strong performance 💪
          </div>
        </div>
        <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2 cursor-pointer hover:bg-slate-50 transition-colors">
          <span className="text-xs font-bold text-slate-900">Last 30 days</span>
          <ChevronDown size={14} />
        </div>
      </div>

      <div className="h-[260px] w-full mt-8 relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}
              labelStyle={{ fontWeight: 'bold' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#0f172a" 
              strokeWidth={1.5} 
              fillOpacity={0.03} 
              fill="#0f172a" 
              dot={{ r: 2, fill: '#0f172a' }}
              activeDot={{ r: 5, stroke: '#fff', strokeWidth: 3, fill: '#0f172a' }}
            />
          </AreaChart>
        </ResponsiveContainer>
        
        {/* Timeline Slider with Draggable Handle Mock */}
        <div className="mt-8 flex items-center justify-between px-2 relative pt-4">
           <div className="absolute top-4 left-0 right-0 h-1.5 bg-slate-100 rounded-full"></div>
           <div className="absolute top-4 left-[20%] right-[30%] h-1.5 bg-slate-200 rounded-full"></div>
           <div className="absolute top-3.5 left-[58%] h-3.5 w-3.5 bg-slate-900 rounded-sm transform rotate-45 border-2 border-white cursor-pointer shadow-lg group">
              <div className="absolute top-[-40px] left-[-50px] whitespace-nowrap bg-white shadow-xl text-xs font-bold px-3 py-1.5 rounded-lg hidden group-hover:block border border-slate-100 text-slate-900">
                Rebalance 11-13 &gt;
              </div>
           </div>
           {['10-25', '11-1', '11-5', '11-10', '11-15', '11-20'].map((d) => (
             <span key={d} className="text-xs text-slate-400 font-bold mt-2">{d}</span>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-12 mt-16 pt-8 border-t border-slate-50">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total profit</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">{stats.totalProfit}</p>
          <p className="text-xs font-bold text-slate-400 mt-0.5">{stats.profitPercent}</p>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Avg. monthly growing</p>
          <div className="flex items-center gap-1 mt-2">
            <p className="text-2xl font-bold text-slate-900">~{stats.avgGrowth}</p>
            <ChevronDown size={18} className="text-slate-400" />
          </div>
          <p className="text-xs font-bold text-slate-400 mt-0.5">~$523</p>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Best-profit strategy</p>
          <div className="flex items-center gap-3 mt-2">
            <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
              <div className="h-6 w-6 rounded-full bg-slate-900 flex items-center justify-center text-[8px] text-white font-black">AE</div>
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">{stats.bestStrategy}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase">AST-E</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-12 mt-12 mb-4">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Protocol Score</p>
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 flex items-center justify-center bg-white text-slate-900 font-black text-xl rounded-2xl border-2 border-dashed border-lime-400 relative">
               B
               <div className="absolute -top-1 -right-1 h-3 w-3 bg-lime-400 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <p className="text-xl font-bold text-slate-900">{stats.score}<span className="text-slate-300 text-sm ml-0.5">/100</span></p>
              <p className="text-xs font-bold text-emerald-500 uppercase tracking-tight">Excellent</p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">AIRA</p>
          <div className="flex items-baseline gap-1 mt-2">
            <p className="text-xl font-bold text-slate-900">74%</p>
            <TrendingUp size={14} className="text-slate-900" />
            <span className="text-xs text-slate-300 ml-1">ⓘ</span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Rebalance accuracy</p>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">PRI</p>
          <div className="flex items-baseline gap-1 mt-2">
            <p className="text-xl font-bold text-slate-900">0.45</p>
            <span className="text-xs text-slate-300 ml-1">ⓘ</span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Resilience index: Risky</p>
        </div>
      </div>
    </div>
  );
};

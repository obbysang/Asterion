
import React from 'react';
import { Activity } from '../types';
import { ExternalLink } from 'lucide-react';

interface Props {
  activities: Activity[];
}

export const ActivityLog: React.FC<Props> = ({ activities }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <h3 className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-400">Execution History</h3>
      <div className="space-y-6">
        {activities.map((activity) => (
          <div key={activity.id} className="relative flex gap-4">
            <div className="flex flex-col items-center">
              <div className="z-10 h-2 w-2 rounded-full bg-slate-300" />
              <div className="h-full w-[1px] bg-slate-100" />
            </div>
            <div className="flex-1 pb-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">{activity.action}</p>
                <span className="text-[10px] text-slate-400 uppercase">{activity.timestamp}</span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">{activity.details}</p>
              <div className="mt-2 flex items-center gap-1.5 text-[10px] font-medium text-blue-500 hover:text-blue-600 cursor-pointer">
                <span className="mono">{activity.txHash}</span>
                <ExternalLink size={10} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

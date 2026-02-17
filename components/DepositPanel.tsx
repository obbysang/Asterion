
import React, { useState } from 'react';

export const DepositPanel: React.FC = () => {
  const [amount, setAmount] = useState('');
  const [mode, setMode] = useState<'deposit' | 'withdraw'>('deposit');

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="mb-6 flex gap-1 rounded-lg bg-slate-100 p-1">
        <button 
          onClick={() => setMode('deposit')}
          className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-all ${mode === 'deposit' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Deposit
        </button>
        <button 
          onClick={() => setMode('withdraw')}
          className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-all ${mode === 'withdraw' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Withdraw
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-slate-500 uppercase">Amount</label>
            <span className="text-[10px] text-slate-400">Balance: 4.82 BNB</span>
          </div>
          <div className="relative">
            <input 
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-4 pr-16 text-lg font-medium outline-none transition-colors focus:border-slate-400 focus:bg-white"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 rounded bg-slate-200 px-2 py-1 text-[10px] font-bold text-slate-600 hover:bg-slate-300">
              MAX
            </button>
          </div>
        </div>

        <button className={`w-full rounded-lg py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 ${mode === 'deposit' ? 'bg-slate-900' : 'bg-slate-700'}`}>
          {mode === 'deposit' ? 'Approve & Deposit' : 'Process Withdrawal'}
        </button>

        <p className="text-center text-[10px] leading-relaxed text-slate-400">
          This vault is fully autonomous. Interactions trigger deterministic rebalancing based on current Decision Kernel parameters.
        </p>
      </div>
    </div>
  );
};

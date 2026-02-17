
import React, { useEffect, useState } from 'react';
import { createAppKit, useAppKitAccount } from '@reown/appkit/react';
import { EthersAdapter } from '@reown/appkit-adapter-ethers';
import { bsc } from '@reown/appkit/networks';
import { Header } from './components/Header';
import { PerformanceChart } from './components/PerformanceChart';
import { AllocationMosaic } from './components/AllocationMosaic';
import { ArchitecturePanel } from './components/ArchitecturePanel';
import { StrategyStateMonitor } from './components/StrategyStateMonitor';
import { VaultDashboard } from './components/VaultDashboard';
import { CapitalAllocationVisualizer } from './components/CapitalAllocationVisualizer';
import { RiskTransparencyPanel } from './components/RiskTransparencyPanel';
import { ActivityLog } from './components/ActivityLog';
import { BreakdownTable } from './components/BreakdownTable';
import { StrategyState } from './types';
import { 
  CHART_DATA, 
  STATS, 
  ALLOCATIONS, 
  EXECUTION_HISTORY, 
  VAULT_DATA, 
  ALLOCATION_DATA, 
  RISK_DATA 
} from './constants';

// Initialize WalletConnect AppKit
const projectId = '761d4a0364d92036423985a9f5d34190';

const metadata = {
  name: 'Asterion Finance',
  description: 'Fully Autonomous Yield & Risk Engine',
  url: window.location.origin,
  icons: ['https://avatars.githubusercontent.com/u/37784886']
};

// Create the kit outside the component to prevent multiple initializations
createAppKit({
  adapters: [new EthersAdapter()],
  networks: [bsc],
  metadata,
  projectId,
  features: {
    analytics: true,
    email: false,
    socials: []
  },
  themeMode: 'light'
});

const App: React.FC = () => {
  const { isConnected } = useAppKitAccount();
  const currentState = StrategyState.GROWTH;

  const activities = EXECUTION_HISTORY.map(ex => ({
    id: ex.id,
    action: ex.stateChange,
    timestamp: ex.timestamp,
    details: 'Autonomous kernel rebalance triggered by deterministic on-chain logic evaluation.',
    txHash: ex.txHash
  }));

  return (
    <div className="dashboard-wrapper">
      <Header />
      
      <div className="mb-10 flex flex-col md:flex-row items-baseline justify-between gap-4">
        <div>
          <h1 className="text-4xl md:text-7xl font-light text-slate-200 tracking-tight leading-none mb-2">Dashboard</h1>
          <p className="text-[10px] md:text-sm font-bold text-slate-400 uppercase tracking-widest">Autonomous Financial Machine Control Center</p>
        </div>
        <div className="text-left md:text-right">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Protocol Engine</p>
           <p className="text-xl font-bold text-slate-900 mono">Asterion v2.5.11-BSC</p>
        </div>
      </div>

      {!isConnected ? (
        <div className="flex-grow flex flex-col items-center justify-center p-8 md:p-20 border-2 border-dashed border-slate-100 rounded-[3rem] bg-slate-50/30 text-center">
          <div className="h-20 w-20 md:h-24 md:w-24 bg-slate-900 text-white rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl shadow-slate-200">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Integrate Wallet</h2>
          <p className="text-slate-500 text-center max-w-md mb-10 font-medium leading-relaxed">
            Connect to the on-chain transparency layer. Asterion is non-custodial; only you control your capital while our engine optimizes for risk-adjusted yield.
          </p>
          <appkit-button />
        </div>
      ) : (
        <div className="space-y-10 animate-in fade-in duration-500">
          {/* Section A: Vault Dashboard (Doc Page 8) */}
          <VaultDashboard data={VAULT_DATA} />

          <div className="grid-dashboard">
            {/* Left Column: Analytics & Visualization */}
            <div className="space-y-10 min-w-0">
              <div className="bg-white rounded-3xl border border-slate-200 p-8">
                <PerformanceChart data={CHART_DATA} stats={STATS} />
              </div>

              {/* Section B: Strategy State Monitor (Doc Page 8) */}
              <StrategyStateMonitor 
                currentState={currentState} 
                lastExecution={EXECUTION_HISTORY[0].timestamp} 
              />

              {/* Section C: Capital Allocation Visualizer (Doc Page 8/9) */}
              <CapitalAllocationVisualizer data={ALLOCATION_DATA} />

              {/* Architecture Panel (Doc Page 12) */}
              <ArchitecturePanel />

              {/* Breakdown Table (Doc Page 26) */}
              <BreakdownTable allocations={ALLOCATIONS} />
            </div>

            {/* Right Column: Risk & Transparency */}
            <div className="space-y-10">
              <AllocationMosaic allocations={ALLOCATIONS} />
              
              {/* Section D: Risk Transparency Panel (Doc Page 9) */}
              <RiskTransparencyPanel data={RISK_DATA} />

              {/* Activity/Execution History (Doc Page 25) */}
              <ActivityLog activities={activities} />
            </div>
          </div>
        </div>
      )}

      {/* Footer State (Doc Page 31/32) */}
      <div className="mt-16 flex flex-col md:flex-row items-center justify-between pt-10 border-t border-slate-100 text-[9px] md:text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] gap-4">
        <div className="flex flex-wrap gap-8 md:gap-12 justify-center">
          <p>Execution: <span className="text-emerald-500">Opportunistic (Active)</span></p>
          <p>Kernel: <span className="text-slate-900 font-black">Deterministic v2.1</span></p>
          <p>Status: <span className="text-slate-900 font-black">Non-Custodial Integrity Verified</span></p>
        </div>
        <div className="flex gap-6 items-center">
          <div className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
          <p className="text-slate-900">Deterministic Engine Online</p>
        </div>
      </div>
    </div>
  );
};

export default App;

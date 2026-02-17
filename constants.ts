
import { 
  StrategyState, 
  VaultDashboardData, 
  AllocationVisualizerData, 
  RiskTransparencyData, 
  ExecutionHistory,
  ChartPoint,
  VaultStats,
  AllocationData
} from './types';

export const VAULT_DATA: VaultDashboardData = {
  userDeposits: '4.82 BNB',
  shareBalance: '1,192,402.10 AST-V',
  withdrawableAmount: '1,245,892.42 USD',
  historicalYield: '+12.81%'
};

export const ALLOCATION_DATA: AllocationVisualizerData = {
  asterDEXEarn: 65.5,
  lps: 20.2,
  farms: 10.3,
  buffer: 4.0
};

export const RISK_DATA: RiskTransparencyData = {
  volatilitySignals: [
    { label: 'TWAP Deviation', value: '0.12%', status: 'Normal' },
    { label: 'Pool Depth Delta', value: '-0.45%', status: 'Normal' },
    { label: 'Gas Price Index', value: '18 Gwei', status: 'Normal' }
  ],
  allocationConstraints: [
    { label: 'Min Earn Exposure', value: '20.00%' },
    { label: 'Max LP Weight', value: '45.00%' },
    { label: 'Slippage Ceiling', value: '0.50%' }
  ],
  strategyInvariants: [
    { label: 'Withdrawability', description: 'Capital is always withdrawable on-chain.', status: 'Met' },
    { label: 'Deterministic Logic', description: 'Zero discretionary authority in kernel.', status: 'Met' },
    { label: 'No Admin Keys', description: 'System is fully immutable.', status: 'Met' }
  ]
};

export const EXECUTION_HISTORY: ExecutionHistory[] = [
  { id: '1', timestamp: '2025-05-12 14:20:01', stateChange: 'Anchor -> Growth', txHash: '0x7a...d2e1' },
  { id: '2', timestamp: '2025-05-11 09:15:44', stateChange: 'Rebalanced LP Ratios', txHash: '0x3b...f9a4' },
  { id: '3', timestamp: '2025-05-10 22:01:12', stateChange: 'Volatility -> Recovery', txHash: '0x1c...e8b3' }
];

// Added missing KERNEL_DATA for ArchitecturePanel system overview
export const KERNEL_DATA = {
  inputs: [
    { label: 'BNB/USD TWAP', value: '$592.41' },
    { label: 'AsterDEX TVL', value: '$42.1M' },
    { label: 'Pancake LP Yield', value: '14.2%' },
    { label: 'Venus Supply Rate', value: '4.8%' }
  ],
  outputs: [
    { label: 'Target Earn Weight', value: '65.5%' },
    { label: 'LP Rebalance Delta', value: '-2.4%' },
    { label: 'Buffer Allocation', value: '4.0%' }
  ]
};

// Added missing INVARIANTS for Protocol safety checks
export const INVARIANTS = [
  { id: '1', label: 'Withdrawability', status: 'MET', description: 'Capital is always withdrawable on-chain.' },
  { id: '2', label: 'Deterministic Logic', status: 'MET', description: 'Zero discretionary authority in kernel.' },
  { id: '3', label: 'No Admin Keys', status: 'MET', description: 'System is fully immutable.' }
];

// Added missing CHART_DATA for PerformanceChart
export const CHART_DATA: ChartPoint[] = [
  { date: '10-25', value: 1245000 },
  { date: '11-1', value: 1248500 },
  { date: '11-5', value: 1242000 },
  { date: '11-10', value: 1251000 },
  { date: '11-15', value: 1249000 },
  { date: '11-20', value: 1255892 }
];

// Added missing STATS for PerformanceChart and overall dashboard
export const STATS: VaultStats = {
  totalBalance: '1,245,892',
  shareBalance: '1,192,402.10 AST-V',
  withdrawableAmount: '1,245,892.42',
  currentAPY: '12.81%',
  totalAssets: '1245892.42',
  changePercent: '+4.2%',
  changeValue: '51,402',
  totalProfit: '$142,301',
  profitPercent: '+12.81%',
  avgGrowth: '$4,102',
  bestStrategy: 'AsterDEX Earn',
  score: '92'
};

// Added missing ALLOCATIONS for AllocationMosaic and BreakdownTable
export const ALLOCATIONS: AllocationData[] = [
  { name: 'AsterDEX Earn', symbol: 'AST-E', amount: '264,000', value: 19.62, price: '$1.00', color: '#00f0ff' },
  { name: 'PancakeSwap', symbol: 'CAKE', amount: '21,390', value: 16.10, price: '$3.41', color: '#0ea5e9' },
  { name: 'Venus', symbol: 'VNS', amount: '44,351', value: 11.66, price: '$0.82', color: '#6366f1' },
  { name: 'Strategy Buffer', symbol: 'BUF', amount: '3,050', value: 12.28, price: '$1.00', color: '#94a3b8' },
  { name: 'Polkadot', symbol: 'DOT', amount: '1,096', value: 11.24, price: '$7.12', color: '#ec4899' },
  { name: 'Power Ledger', symbol: 'POWR', amount: '15,402', value: 10.9, price: '$0.32', color: '#f43f5e' },
  { name: 'Solar', symbol: 'SLR', amount: '82,100', value: 9.6, price: '$0.15', color: '#fb7185' },
  { name: 'Chainlink', symbol: 'LINK', amount: '1,240', value: 8.5, price: '$18.42', color: '#334155' }
];

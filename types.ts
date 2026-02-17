
export enum StrategyState {
  ANCHOR = 'Anchor',
  GROWTH = 'Growth',
  VOLATILITY = 'Volatility',
  RECOVERY = 'Recovery'
}

export interface VaultDashboardData {
  userDeposits: string;
  shareBalance: string;
  withdrawableAmount: string;
  historicalYield: string;
}

// Added missing VaultStats interface for VaultCard and PerformanceChart components
export interface VaultStats {
  totalBalance: string;
  shareBalance: string;
  withdrawableAmount: string;
  currentAPY: string;
  totalAssets: string;
  changePercent: string;
  changeValue: string;
  totalProfit: string;
  profitPercent: string;
  avgGrowth: string;
  bestStrategy: string;
  score: string;
}

export interface AllocationVisualizerData {
  asterDEXEarn: number;
  lps: number;
  farms: number;
  buffer: number;
}

// Added missing AllocationData interface for charts and breakdown tables
export interface AllocationData {
  name: string;
  value: number;
  color: string;
  symbol: string;
  amount: string;
  price: string;
}

export interface RiskTransparencyData {
  volatilitySignals: { label: string; value: string; status: 'Normal' | 'Elevated' | 'Critical' }[];
  allocationConstraints: { label: string; value: string }[];
  strategyInvariants: { label: string; description: string; status: 'Met' | 'Violated' }[];
}

// Added missing RiskMetrics interface for RiskPanel
export interface RiskMetrics {
  marketVolatility: string;
  ilRisk: string;
  uptime: string;
}

export interface ExecutionHistory {
  id: string;
  timestamp: string;
  stateChange: string;
  txHash: string;
}

// Added missing Activity interface for ActivityLog
export interface Activity {
  id: string;
  action: string;
  timestamp: string;
  details: string;
  txHash: string;
}

// Added missing ChartPoint interface for performance tracking
export interface ChartPoint {
  date: string;
  value: number;
}

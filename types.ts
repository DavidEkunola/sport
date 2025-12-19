
export enum MarketType {
  // Renamed from 1X2 to W1X2 to avoid numeric member name error
  W1X2 = '1X2',
  OVER_UNDER = 'O/U 2.5',
  GG_NG = 'GG/NG',
  DOUBLE_CHANCE = 'Double Chance'
}

export interface MatchSelection {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  market: MarketType;
  selection: string;
  odds: number;
  startTime: string;
}

export interface BetSlip {
  bookingCode: string;
  selections: MatchSelection[];
  totalOdds: number;
}

export enum OptimizationStrategy {
  SAFE = 'Safe (Bankers)',
  BALANCED = 'Balanced',
  AGGRESSIVE = 'High Value'
}

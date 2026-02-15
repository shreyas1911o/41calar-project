export type GameMode = '30s' | '1m' | '3m';

export type BetType = 'color' | 'number' | 'size';

export type ColorOption = 'green' | 'violet' | 'red';
export type SizeOption = 'big' | 'small';

export interface User {
  id: string;
  name: string;
  mobile: string;
  walletBalance: number;
  bonusBalance: number;
  vipLevel: number;
  isAdmin: boolean;
}

export interface GameRound {
  roundId: string;
  mode: GameMode;
  startTime: number; // Unix timestamp
  endTime: number; // Unix timestamp
  status: 'waiting' | 'locked' | 'completed';
  result?: {
    number: number;
    color: ColorOption | ColorOption[]; // 0 and 5 can be dual colors
    size: SizeOption;
  };
}

export interface Bet {
  id: string;
  roundId: string;
  type: BetType;
  selection: string | number;
  amount: number;
  status: 'pending' | 'win' | 'loss';
  winAmount?: number;
  timestamp: number;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'bet' | 'win';
  amount: number;
  status: 'success' | 'pending' | 'failed';
  timestamp: number;
  description: string;
}

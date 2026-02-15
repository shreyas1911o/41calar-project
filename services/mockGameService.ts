import { GameRound, Bet, ColorOption, SizeOption } from '../types';
import { NUMBER_COLORS } from '../constants';

// Helper to generate a random result
const generateResult = () => {
  const number = Math.floor(Math.random() * 10);
  const size: SizeOption = number >= 5 ? 'big' : 'small';
  const colors: ColorOption[] = NUMBER_COLORS[number] as ColorOption[];
  
  return { number, size, color: colors };
};

// Mock history
export const generateHistory = (count: number): GameRound[] => {
  const history: GameRound[] = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const res = generateResult();
    history.push({
      roundId: (20240000 + i).toString(),
      mode: '30s',
      startTime: now - (i * 30000),
      endTime: now - ((i - 1) * 30000),
      status: 'completed',
      result: res
    });
  }
  return history.reverse();
};

export const checkWin = (bet: Bet, result: { number: number, size: SizeOption, color: ColorOption | ColorOption[] }): number => {
  let multiplier = 0;
  
  if (bet.type === 'number') {
    if (parseInt(bet.selection.toString()) === result.number) multiplier = 9;
  } else if (bet.type === 'size') {
    if (bet.selection === result.size) multiplier = 2;
  } else if (bet.type === 'color') {
    // Exact match logic simplified for demo
    // If selecting Violet and result is Violet (0 or 5), payout is higher usually, but standard is:
    // Green/Red = x2 (or x1.5 if result is violet mixed)
    // Violet = x4.5
    const resultColors = Array.isArray(result.color) ? result.color : [result.color];
    
    if (resultColors.includes(bet.selection as ColorOption)) {
       if (bet.selection === 'violet') multiplier = 4.5;
       else if (resultColors.length > 1) multiplier = 1.5; // Half win
       else multiplier = 2;
    }
  }

  return bet.amount * multiplier;
};
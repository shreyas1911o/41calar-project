import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, AlertCircle, History, Trophy, Coins } from 'lucide-react';
import { GameRound, Bet, User } from '../types';
import { generateHistory, checkWin } from '../services/mockGameService';
import { NUMBER_COLORS } from '../constants';

interface GameProps {
  user: User;
  onUpdateBalance: (newBal: number) => void;
}

export const Game: React.FC<GameProps> = ({ user, onUpdateBalance }) => {
  const [timeLeft, setTimeLeft] = useState(30);
  const [currentRoundId, setCurrentRoundId] = useState(20240501);
  const [history, setHistory] = useState<GameRound[]>([]);
  const [selectedBet, setSelectedBet] = useState<{ type: string, value: string | number } | null>(null);
  const [betAmount, setBetAmount] = useState<number>(10);
  const [showBetModal, setShowBetModal] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [lastWin, setLastWin] = useState(0);
  const [myBets, setMyBets] = useState<Bet[]>([]);
  
  // Audio refs (simulated)
  const tickAudio = useRef<HTMLAudioElement | null>(null);

  // Initial Load
  useEffect(() => {
    setHistory(generateHistory(20));
  }, []);

  // Timer Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 5 && prev > 0) {
            setIsLocked(true);
        }
        if (prev <= 0) {
          handleRoundEnd();
          return 30; // Reset
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentRoundId]);

  const handleRoundEnd = () => {
    setIsLocked(true);
    // 1. Simulate Server Result
    const newNumber = Math.floor(Math.random() * 10);
    const newSize = newNumber >= 5 ? 'big' : 'small';
    const newColors = NUMBER_COLORS[newNumber];
    
    const newRound: GameRound = {
      roundId: currentRoundId.toString(),
      mode: '30s',
      startTime: Date.now(),
      endTime: Date.now() + 30000,
      status: 'completed',
      result: {
        number: newNumber,
        size: newSize,
        color: newColors as any
      }
    };

    // 2. Check Wins
    let totalWin = 0;
    const currentRoundBets = myBets.filter(b => b.roundId === currentRoundId.toString());
    currentRoundBets.forEach(bet => {
        const win = checkWin(bet, newRound.result!);
        if (win > 0) totalWin += win;
    });

    // 3. Update State
    setHistory(prev => [newRound, ...prev]);
    setCurrentRoundId(prev => prev + 1);
    
    // 4. Animation Trigger
    if (totalWin > 0) {
        setLastWin(totalWin);
        onUpdateBalance(user.walletBalance + totalWin);
        setShowResult(true);
        setTimeout(() => setShowResult(false), 4000);
    }

    setIsLocked(false);
    setTimeLeft(30);
  };

  const placeBet = () => {
    if (!selectedBet) return;
    if (user.walletBalance < betAmount) {
        alert("Insufficient Balance");
        return;
    }
    
    const newBet: Bet = {
        id: Math.random().toString(),
        roundId: currentRoundId.toString(),
        type: selectedBet.type as any,
        selection: selectedBet.value,
        amount: betAmount,
        status: 'pending',
        timestamp: Date.now()
    };

    onUpdateBalance(user.walletBalance - betAmount);
    setMyBets(prev => [newBet, ...prev]);
    setShowBetModal(false);
    setSelectedBet(null);
  };

  const openBetModal = (type: string, value: string | number) => {
      if (isLocked) return;
      setSelectedBet({ type, value });
      setShowBetModal(true);
  };

  return (
    <div className="pb-8">
      {/* Timer & Period Section */}
      <div className="px-4 py-6 bg-gradient-to-r from-gray-900 to-[#111] rounded-b-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-600/10 blur-3xl rounded-full"></div>
        
        <div className="flex justify-between items-center relative z-10">
            <div>
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <Trophy size={14} className="text-yellow-500"/>
                    <span>Period: 30s</span>
                </div>
                <h2 className="text-3xl font-brand font-bold tracking-widest text-white">
                    {currentRoundId}
                </h2>
            </div>
            <div className="flex flex-col items-end">
                <span className="text-xs text-gray-400 mb-1">Time Remaining</span>
                <div className="flex gap-1">
                     {[0, 0, ...timeLeft.toString().split('')].slice(-2).map((digit, i) => (
                         <div key={i} className={`w-10 h-12 bg-gray-800 rounded-lg flex items-center justify-center border border-gray-700 text-2xl font-bold font-mono ${timeLeft <= 5 ? 'text-red-500 animate-pulse border-red-900' : 'text-white'}`}>
                             {digit}
                         </div>
                     ))}
                </div>
            </div>
        </div>

        {/* Locked Overlay */}
        {isLocked && (
            <div className="mt-4 bg-red-900/20 border border-red-500/30 rounded-lg p-2 flex items-center justify-center gap-2 text-red-400 text-sm animate-pulse">
                <AlertCircle size={16} />
                <span>Round Locked - Calculating Results</span>
            </div>
        )}
      </div>

      {/* Betting Board */}
      <div className="px-3 mt-6 relative z-10">
        
        {/* Color Buttons */}
        <div className="grid grid-cols-3 gap-3 mb-6">
            <button onClick={() => openBetModal('color', 'green')} disabled={isLocked} className="relative group overflow-hidden bg-emerald-600 hover:bg-emerald-500 p-4 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <span className="relative z-10 font-bold text-lg tracking-wider">GREEN</span>
                <span className="block text-xs text-emerald-200/70 relative z-10">ODDS x2</span>
            </button>
             <button onClick={() => openBetModal('color', 'violet')} disabled={isLocked} className="relative group overflow-hidden bg-violet-600 hover:bg-violet-500 p-4 rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <span className="relative z-10 font-bold text-lg tracking-wider">VIOLET</span>
                <span className="block text-xs text-violet-200/70 relative z-10">ODDS x4.5</span>
            </button>
             <button onClick={() => openBetModal('color', 'red')} disabled={isLocked} className="relative group overflow-hidden bg-rose-600 hover:bg-rose-500 p-4 rounded-xl shadow-[0_0_15px_rgba(244,63,94,0.3)] transition-all">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <span className="relative z-10 font-bold text-lg tracking-wider">RED</span>
                <span className="block text-xs text-rose-200/70 relative z-10">ODDS x2</span>
            </button>
        </div>

        {/* Number Grid */}
        <div className="bg-[#111] p-4 rounded-2xl border border-gray-800 shadow-xl mb-6">
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                <Coins size={12} /> Select Number (x9)
            </h3>
            <div className="grid grid-cols-5 gap-3">
                {[0,1,2,3,4,5,6,7,8,9].map((num) => {
                    const colors = NUMBER_COLORS[num];
                    let bgClass = '';
                    if (colors.length === 1) {
                        bgClass = colors[0] === 'green' ? 'from-emerald-600 to-emerald-800' : 'from-rose-600 to-rose-800';
                    } else {
                        bgClass = 'from-purple-600 via-rose-500 to-emerald-500'; // Multi for 0/5
                    }

                    return (
                        <button 
                            key={num} 
                            onClick={() => openBetModal('number', num)}
                            disabled={isLocked}
                            className={`aspect-square rounded-full bg-gradient-to-br ${bgClass} p-[1px] shadow-lg transform active:scale-90 transition-transform`}
                        >
                            <div className="w-full h-full rounded-full bg-[#151515] flex items-center justify-center group hover:bg-transparent transition-colors">
                                <span className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-br ${bgClass} group-hover:text-white`}>
                                    {num}
                                </span>
                            </div>
                        </button>
                    )
                })}
            </div>
        </div>

        {/* Size Buttons */}
        <div className="grid grid-cols-2 gap-4 mb-8">
            <button onClick={() => openBetModal('size', 'big')} disabled={isLocked} className="py-3 rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 font-bold text-black shadow-lg shadow-orange-500/20 active:scale-95 transition-transform">
                BIG <span className="text-xs opacity-70 ml-1">(5-9)</span>
            </button>
            <button onClick={() => openBetModal('size', 'small')} disabled={isLocked} className="py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 font-bold text-black shadow-lg shadow-blue-500/20 active:scale-95 transition-transform">
                SMALL <span className="text-xs opacity-70 ml-1">(0-4)</span>
            </button>
        </div>

        {/* History Table */}
        <div className="bg-[#111] rounded-xl border border-gray-800 overflow-hidden">
             <div className="p-3 bg-gray-900 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-300 font-medium">
                    <History size={16} /> History
                </div>
             </div>
             <table className="w-full text-sm">
                 <thead>
                     <tr className="text-gray-500 border-b border-gray-800">
                         <th className="p-3 text-left">Period</th>
                         <th className="p-3">Number</th>
                         <th className="p-3">Big/Small</th>
                         <th className="p-3 text-right">Color</th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-800">
                     {history.slice(0, 10).map((round) => (
                         <tr key={round.roundId} className="hover:bg-white/5 transition-colors">
                             <td className="p-3 font-mono text-gray-400">{round.roundId}</td>
                             <td className={`p-3 text-center font-bold text-lg`} style={{ color: NUMBER_COLORS[round.result!.number].includes('green') ? '#10b981' : '#f43f5e' }}>{round.result?.number}</td>
                             <td className="p-3 text-center capitalize text-gray-300">{round.result?.size}</td>
                             <td className="p-3 flex justify-end gap-1">
                                 {Array.isArray(round.result?.color) ? round.result?.color.map((c, i) => (
                                     <div key={i} className={`w-3 h-3 rounded-full ${c === 'green' ? 'bg-emerald-500' : c === 'red' ? 'bg-rose-500' : 'bg-violet-500'}`} />
                                 )) : null}
                             </td>
                         </tr>
                     ))}
                 </tbody>
             </table>
        </div>
      </div>

      {/* Bet Modal */}
      <AnimatePresence>
        {showBetModal && (
            <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end md:items-center justify-center"
            >
                <motion.div 
                    initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
                    className="bg-[#151515] w-full max-w-md md:rounded-2xl rounded-t-2xl border-t border-gray-700 p-6"
                >
                    <div className="flex justify-between items-center mb-6">
                         <h3 className="text-xl font-bold">
                             Bet on <span className="uppercase text-yellow-400">{selectedBet?.value}</span>
                         </h3>
                         <button onClick={() => setShowBetModal(false)} className="text-gray-500">Close</button>
                    </div>

                    <div className="grid grid-cols-4 gap-2 mb-6">
                        {[10, 50, 100, 500, 1000, 5000].map(amt => (
                            <button 
                                key={amt}
                                onClick={() => setBetAmount(amt)}
                                className={`py-2 rounded border ${betAmount === amt ? 'bg-red-600 border-red-600 text-white' : 'border-gray-700 text-gray-400'}`}
                            >
                                {amt}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 bg-gray-900 p-3 rounded-lg mb-6">
                        <button onClick={() => setBetAmount(Math.max(10, betAmount - 10))} className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center text-xl">-</button>
                        <input 
                            type="number" 
                            value={betAmount} 
                            onChange={(e) => setBetAmount(Number(e.target.value))}
                            className="flex-1 bg-transparent text-center text-2xl font-bold focus:outline-none"
                        />
                        <button onClick={() => setBetAmount(betAmount + 10)} className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center text-xl">+</button>
                    </div>

                    <div className="text-sm text-gray-400 mb-6 flex justify-between">
                        <span>Balance: ₹{user.walletBalance}</span>
                        <span>Total: <span className="text-red-500 font-bold">₹{betAmount}</span></span>
                    </div>

                    <button onClick={placeBet} className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl font-bold text-lg shadow-lg shadow-red-600/20 active:scale-95 transition-transform">
                        CONFIRM BET
                    </button>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Win Celebration Overlay */}
      <AnimatePresence>
        {showResult && (
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex items-center justify-center pointer-events-none"
            >
                <div className="relative">
                    <div className="absolute inset-0 bg-yellow-500/20 blur-[100px]"></div>
                    <div className="bg-[#1a1a1a] border-2 border-yellow-500 p-8 rounded-3xl text-center shadow-[0_0_50px_rgba(234,179,8,0.5)] transform rotate-1">
                        <Trophy size={64} className="mx-auto text-yellow-400 mb-4 animate-bounce" />
                        <h2 className="text-4xl font-black text-white mb-2">YOU WON!</h2>
                        <div className="text-5xl font-mono font-bold text-green-400 drop-shadow-lg">
                            +₹{lastWin}
                        </div>
                        <p className="mt-4 text-gray-400 text-sm">Added to wallet</p>
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

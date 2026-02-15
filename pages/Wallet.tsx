import React from 'react';
import { CreditCard, ArrowUpRight, ArrowDownLeft, Shield } from 'lucide-react';

interface WalletProps {
    balance: number;
}

export const Wallet: React.FC<WalletProps> = ({ balance }) => {
  return (
    <div className="p-6 pt-10">
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 shadow-2xl relative overflow-hidden mb-8">
         <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
         
         <div className="relative z-10">
            <span className="text-gray-400 text-sm">Total Assets</span>
            <h1 className="text-4xl font-bold mt-2 text-white">₹{balance.toLocaleString()}.00</h1>
            
            <div className="flex gap-4 mt-8">
                <button className="flex-1 bg-green-600 hover:bg-green-500 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                    <ArrowDownLeft size={18} /> Deposit
                </button>
                 <button className="flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                    <ArrowUpRight size={18} /> Withdraw
                </button>
            </div>
         </div>
      </div>

      <div className="mb-6">
        <h3 className="font-bold text-lg mb-4">Payment Methods</h3>
        <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-[#111] rounded-xl border border-gray-800 flex flex-col items-center gap-2 hover:border-gray-600 transition-colors cursor-pointer">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" alt="UPI" className="h-8 invert" />
                <span className="text-xs text-gray-400">Instant Transfer</span>
            </div>
             <div className="p-4 bg-[#111] rounded-xl border border-gray-800 flex flex-col items-center gap-2 hover:border-gray-600 transition-colors cursor-pointer">
                <CreditCard className="text-blue-500 h-8 w-8" />
                <span className="text-xs text-gray-400">Card / NetBanking</span>
            </div>
        </div>
      </div>

      <div>
          <h3 className="font-bold text-lg mb-4">Recent Transactions</h3>
          <div className="space-y-3">
              {[1,2,3].map(i => (
                  <div key={i} className="flex justify-between items-center p-4 bg-[#111] rounded-xl border border-gray-800">
                      <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${i===1 ? 'bg-red-900/30 text-red-500' : 'bg-green-900/30 text-green-500'}`}>
                              {i===1 ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                          </div>
                          <div>
                              <div className="font-bold">{i===1 ? 'Withdrawal' : 'Deposit'}</div>
                              <div className="text-xs text-gray-500">Today, 10:2{i} AM</div>
                          </div>
                      </div>
                      <div className={`font-mono font-bold ${i===1 ? 'text-red-500' : 'text-green-500'}`}>
                          {i===1 ? '-' : '+'}₹{i*500}
                      </div>
                  </div>
              ))}
          </div>
      </div>

      <div className="mt-8 flex items-center gap-2 text-xs text-gray-500 justify-center">
          <Shield size={12} />
          <span>Secure 256-bit SSL Encrypted Payments</span>
      </div>
    </div>
  );
};

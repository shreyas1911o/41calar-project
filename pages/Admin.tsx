import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { Users, DollarSign, Activity, AlertTriangle } from 'lucide-react';

const data = [
  { name: '00:00', bets: 4000, wins: 2400 },
  { name: '04:00', bets: 3000, wins: 1398 },
  { name: '08:00', bets: 2000, wins: 9800 },
  { name: '12:00', bets: 2780, wins: 3908 },
  { name: '16:00', bets: 1890, wins: 4800 },
  { name: '20:00', bets: 2390, wins: 3800 },
  { name: '23:59', bets: 3490, wins: 4300 },
];

export const AdminDashboard: React.FC = () => {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
          <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-gray-400">Real-time monitoring and control</p>
          </div>
          <div className="flex gap-4">
              <span className="px-3 py-1 bg-green-900/30 text-green-500 rounded-full text-sm border border-green-900 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> System Operational
              </span>
          </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-900/20 text-blue-500 rounded-lg">
                      <Users size={24} />
                  </div>
                  <span className="text-green-500 text-sm font-bold">+12%</span>
              </div>
              <h3 className="text-gray-400 text-sm">Total Users</h3>
              <p className="text-2xl font-bold text-white mt-1">24,593</p>
          </div>
          
           <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-green-900/20 text-green-500 rounded-lg">
                      <DollarSign size={24} />
                  </div>
                  <span className="text-green-500 text-sm font-bold">+5.4%</span>
              </div>
              <h3 className="text-gray-400 text-sm">Total Revenue (Today)</h3>
              <p className="text-2xl font-bold text-white mt-1">₹8,43,292</p>
          </div>

           <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-purple-900/20 text-purple-500 rounded-lg">
                      <Activity size={24} />
                  </div>
              </div>
              <h3 className="text-gray-400 text-sm">Active Bets</h3>
              <p className="text-2xl font-bold text-white mt-1">1,204</p>
          </div>

          <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-red-900/20 text-red-500 rounded-lg">
                      <AlertTriangle size={24} />
                  </div>
              </div>
              <h3 className="text-gray-400 text-sm">Profit Margin</h3>
              <p className="text-2xl font-bold text-white mt-1">62.8%</p>
          </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 bg-[#111] p-6 rounded-xl border border-gray-800">
              <h3 className="font-bold text-lg mb-6">Revenue Overview</h3>
              <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis dataKey="name" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }} />
                        <Line type="monotone" dataKey="bets" stroke="#8884d8" strokeWidth={2} />
                        <Line type="monotone" dataKey="wins" stroke="#82ca9d" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
              </div>
          </div>

          <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <h3 className="font-bold text-lg mb-6">Live Game Control</h3>
              
              <div className="space-y-6">
                  <div>
                      <label className="text-xs text-gray-500 uppercase font-bold">Current Round ID</label>
                      <div className="text-xl font-mono mt-1">20240532</div>
                  </div>

                  <div>
                      <label className="text-xs text-gray-500 uppercase font-bold">Override Next Result</label>
                      <div className="grid grid-cols-5 gap-2 mt-2">
                          {[0,1,2,3,4].map(n => (
                              <button key={n} className="bg-gray-800 hover:bg-gray-700 p-2 rounded text-sm transition-colors">{n}</button>
                          ))}
                      </div>
                      <div className="grid grid-cols-5 gap-2 mt-2">
                           {[5,6,7,8,9].map(n => (
                              <button key={n} className="bg-gray-800 hover:bg-gray-700 p-2 rounded text-sm transition-colors">{n}</button>
                          ))}
                      </div>
                  </div>

                  <div className="pt-4 border-t border-gray-800">
                      <button className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-lg transition-colors">
                          Force Stop Game
                      </button>
                  </div>
              </div>
          </div>
      </div>
      
       {/* Recent Users Table */}
       <div className="bg-[#111] rounded-xl border border-gray-800 overflow-hidden">
             <div className="p-6 border-b border-gray-800 flex justify-between">
                <h3 className="font-bold text-lg">Recent Users</h3>
                <button className="text-sm text-blue-500">View All</button>
             </div>
             <table className="w-full text-left">
                 <thead className="bg-[#0a0a0a] text-gray-500 text-sm">
                     <tr>
                         <th className="p-4">User</th>
                         <th className="p-4">Status</th>
                         <th className="p-4">Wallet</th>
                         <th className="p-4">Registered</th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-800 text-sm">
                     {[1,2,3,4,5].map(i => (
                         <tr key={i} className="hover:bg-white/5">
                             <td className="p-4">
                                 <div className="flex items-center gap-3">
                                     <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">U</div>
                                     <div>
                                         <div className="font-bold">User_{9823+i}</div>
                                         <div className="text-xs text-gray-500">+91 98765 4321{i}</div>
                                     </div>
                                 </div>
                             </td>
                             <td className="p-4"><span className="px-2 py-1 bg-green-900/30 text-green-500 rounded text-xs">Active</span></td>
                             <td className="p-4">₹{(Math.random() * 10000).toFixed(2)}</td>
                             <td className="p-4 text-gray-500">Just now</td>
                         </tr>
                     ))}
                 </tbody>
             </table>
       </div>

    </div>
  );
};

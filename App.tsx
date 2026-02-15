import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Game } from './pages/Game';
import { Wallet } from './pages/Wallet';
import { AdminDashboard } from './pages/Admin';
import { Logo } from './components/Logo';
import { User } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User>({
    id: 'u1',
    name: 'Player One',
    mobile: '9876543210',
    walletBalance: 1500,
    bonusBalance: 50,
    vipLevel: 1,
    isAdmin: false
  });

  const handleLogin = (mobile: string) => {
      // Admin backdoor
      if (mobile === '0000000000') {
          setUser({ ...user, isAdmin: true, name: 'Super Admin' });
      }
      setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
      return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout userBalance={user.walletBalance}>
        <Routes>
          <Route path="/" element={<Game user={user} onUpdateBalance={(b) => setUser({...user, walletBalance: b})} />} />
          <Route path="/wallet" element={<Wallet balance={user.walletBalance} />} />
          <Route path="/admin" element={user.isAdmin ? <AdminDashboard /> : <Navigate to="/" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

const LoginScreen: React.FC<{ onLogin: (m: string) => void }> = ({ onLogin }) => {
    const [mobile, setMobile] = useState('');
    
    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover opacity-10 blur-sm"></div>
            
            <div className="relative z-10 w-full max-w-md bg-[#111]/80 backdrop-blur-xl border border-gray-800 rounded-3xl p-8 shadow-2xl">
                <div className="flex justify-center mb-10">
                    <Logo size="large" />
                </div>
                
                <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
                <p className="text-gray-400 mb-8">Login to continue winning</p>
                
                <div className="space-y-4">
                    <div>
                        <label className="text-xs text-gray-500 ml-1">Mobile Number</label>
                        <div className="flex items-center bg-[#0a0a0a] border border-gray-700 rounded-xl p-3 mt-1 focus-within:border-red-500 transition-colors">
                            <span className="text-gray-400 border-r border-gray-700 pr-3 mr-3">+91</span>
                            <input 
                                type="text" 
                                placeholder="Enter mobile number" 
                                className="bg-transparent flex-1 text-white focus:outline-none"
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                            />
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => onLogin(mobile)}
                        className="w-full py-4 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl font-bold text-white shadow-lg shadow-red-900/40 hover:scale-[1.02] transition-transform"
                    >
                        LOGIN SECURELY
                    </button>

                    <div className="text-center mt-4">
                         <span className="text-sm text-gray-500">Login with admin (0000000000) for panel</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;

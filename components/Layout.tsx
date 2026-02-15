import React from 'react';
import { Logo } from './Logo';
import { Link, useLocation } from 'react-router-dom';
import { Home, Wallet, User, BarChart2, ShieldCheck } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  userBalance?: number;
}

export const Layout: React.FC<LayoutProps> = ({ children, userBalance = 0 }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex">
         {/* Admin Sidebar */}
        <aside className="w-64 border-r border-gray-800 bg-[#0a0a0a] hidden md:flex flex-col">
          <div className="p-6 flex justify-center border-b border-gray-800">
            <Logo size="default" />
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <Link to="/admin" className="flex items-center space-x-3 px-4 py-3 bg-red-900/20 text-red-500 rounded-lg border border-red-900/50">
              <BarChart2 size={20} />
              <span>Dashboard</span>
            </Link>
             <div className="px-4 py-3 text-gray-500 flex items-center space-x-3 cursor-not-allowed">
              <ShieldCheck size={20} />
              <span>Security</span>
            </div>
            <div className="px-4 py-3 text-gray-500 flex items-center space-x-3 cursor-not-allowed">
              <User size={20} />
              <span>Users</span>
            </div>
          </nav>
        </aside>
        <main className="flex-1 overflow-y-auto">
           {children}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-20 md:pb-0 relative overflow-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-40 glass-panel border-b border-white/5 px-4 py-3 flex justify-between items-center">
        <Logo size="small" />
        <div className="flex items-center gap-4">
            <div className="bg-gray-900/80 px-3 py-1 rounded-full border border-gray-700 flex items-center gap-2">
                <span className="text-xs text-gray-400">BAL</span>
                <span className="font-bold text-green-400">₹{userBalance.toLocaleString()}</span>
            </div>
            {/* Mobile Menu Trigger could go here */}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto md:max-w-2xl lg:max-w-4xl min-h-[calc(100vh-60px)] relative z-10">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a] border-t border-gray-800 pb-safe md:hidden">
        <div className="flex justify-around items-center h-16">
          <Link to="/" className={`flex flex-col items-center gap-1 ${location.pathname === '/' ? 'text-red-500' : 'text-gray-500'}`}>
            <Home size={20} />
            <span className="text-[10px]">Home</span>
          </Link>
          <Link to="/activity" className={`flex flex-col items-center gap-1 ${location.pathname === '/activity' ? 'text-red-500' : 'text-gray-500'}`}>
            <BarChart2 size={20} />
            <span className="text-[10px]">Activity</span>
          </Link>
          <div className="relative -top-5">
             <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-red-600 to-orange-600 flex items-center justify-center shadow-lg shadow-red-900/50 border-4 border-[#0a0a0a]">
                <Logo size="small" animated={false} />
             </div>
          </div>
          <Link to="/wallet" className={`flex flex-col items-center gap-1 ${location.pathname === '/wallet' ? 'text-red-500' : 'text-gray-500'}`}>
            <Wallet size={20} />
            <span className="text-[10px]">Wallet</span>
          </Link>
           <Link to="/profile" className={`flex flex-col items-center gap-1 ${location.pathname === '/profile' ? 'text-red-500' : 'text-gray-500'}`}>
            <User size={20} />
            <span className="text-[10px]">Account</span>
          </Link>
        </div>
      </nav>
    </div>
  );
};

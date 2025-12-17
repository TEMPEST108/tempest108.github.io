
import React, { useState, useRef } from 'react';
import { Hammer, ShieldCheck, Home, Box, Map, Briefcase, LogOut, RefreshCw, BookOpen } from 'lucide-react';
import { AdminLoginModal } from './AdminLoginModal';
import { useData } from '../contexts/DataContext';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, setActiveSection }) => {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const tapCount = useRef(0);
  const lastTap = useRef(0);
  const { isAdmin, logout, resetData } = useData();

  const handleLogoClick = () => {
    setActiveSection('home');
    
    // Triple tap logic
    const now = Date.now();
    if (now - lastTap.current < 500) {
      tapCount.current += 1;
    } else {
      tapCount.current = 1;
    }
    lastTap.current = now;

    if (tapCount.current === 3) {
      if (!isAdmin) {
        setShowAdminLogin(true);
      }
      tapCount.current = 0;
    }
  };

  const navItems = [
    { id: 'home', label: 'Sanctum', icon: Home },
    { id: 'portfolio', label: 'Artifacts', icon: Box },
    { id: 'roadmap', label: 'Prophecies', icon: Map },
    { id: 'blog', label: 'Logs', icon: BookOpen },
    { id: 'services', label: 'Bounties', icon: Briefcase },
  ];

  return (
    <>
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[95vw] sm:max-w-fit">
        <div className="flex items-center gap-1 sm:gap-4 px-2 sm:px-6 py-3 bg-forge-black/90 backdrop-blur-xl border border-forge-neon/30 rounded-2xl sm:rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.5)] relative overflow-hidden ring-1 ring-white/5">
          
          {/* Scanline effect inside nav */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.03)_1px,transparent_1px)] bg-[size:100%_2px] pointer-events-none"></div>

          {/* Logo / Home / Admin Trigger */}
          <div 
            className="relative group flex items-center justify-center px-2 sm:px-4 cursor-pointer select-none border-r border-gray-800 pr-4 mr-1 sm:mr-2" 
            onClick={handleLogoClick}
          >
             <div className="relative">
                <Hammer className={`h-6 w-6 sm:h-7 sm:w-7 ${isAdmin ? 'text-green-500' : 'text-forge-magma'} group-hover:text-forge-neon transition-colors duration-300`} />
                {isAdmin && <ShieldCheck className="w-3 h-3 text-green-500 absolute -top-1 -right-1 animate-pulse" />}
             </div>
             <div className="hidden lg:flex flex-col ml-3 leading-none">
                <span className="font-serif font-bold text-sm text-gray-200 tracking-wider group-hover:text-white">BEZALEL'S</span>
                <span className="text-[9px] font-mono text-forge-magma tracking-[0.2em] group-hover:text-forge-neon">FORGE</span>
             </div>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative px-3 py-2 sm:px-4 sm:py-2 rounded-xl flex items-center gap-2 transition-all duration-300 group/btn
                    ${isActive 
                      ? 'bg-forge-neon/10 text-forge-neon shadow-[0_0_15px_rgba(0,243,255,0.15)]' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : 'scale-100'} transition-transform`} />
                  <span className={`hidden lg:block font-mono text-xs tracking-wider ${isActive ? 'font-bold' : ''}`}>
                    {item.label}
                  </span>
                  
                  {/* Active Indicator Dot */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-forge-neon rounded-full shadow-[0_0_5px_rgba(0,243,255,1)]"></span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Admin Controls */}
          {isAdmin && (
            <div className="ml-2 sm:ml-4 flex items-center gap-1 border-l border-gray-800 pl-2 sm:pl-4">
              <button onClick={() => { if(confirm('Reset all data?')) resetData() }} className="p-2 text-gray-500 hover:text-red-500 transition-colors" title="Reset Data">
                <RefreshCw className="w-4 h-4" />
              </button>
              <button onClick={logout} className="p-2 text-gray-500 hover:text-white transition-colors" title="Logout">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </nav>

      <AdminLoginModal isOpen={showAdminLogin} onClose={() => setShowAdminLogin(false)} />
    </>
  );
};

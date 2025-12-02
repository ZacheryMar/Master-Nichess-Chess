import React from 'react';
import { Home, Play, Settings, Trophy, User, LogOut } from 'lucide-react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'play', label: 'Jugar', icon: Play },
    { id: 'tournaments', label: 'Torneos', icon: Trophy },
    { id: 'settings', label: 'Ajustes', icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full md:w-24 md:h-screen bg-slate-900 border-t md:border-t-0 md:border-r border-slate-800 z-50 flex md:flex-col justify-between items-center py-2 md:py-6">
      
      {/* Brand Icon (Hidden on mobile usually, or small) */}
      <div className="hidden md:flex flex-col items-center mb-8">
        <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.5)]">
            <span className="text-slate-900 font-bold text-xl brand-font">C</span>
        </div>
      </div>

      {/* Nav Links */}
      <div className="flex md:flex-col w-full justify-around md:justify-start gap-1 md:gap-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id as ViewState)}
              className={`flex flex-col md:flex-row items-center justify-center md:justify-start md:px-4 p-2 md:py-3 transition-all duration-300 group
                ${isActive ? 'text-amber-400' : 'text-slate-400 hover:text-slate-100'}
              `}
            >
              <div className={`p-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-slate-800 shadow-lg' : 'group-hover:bg-slate-800'}`}>
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] md:hidden mt-1">{item.label}</span>
              <span className={`hidden md:block ml-3 absolute left-20 bg-slate-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none border border-slate-700`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* User / Logout */}
      <div className="hidden md:flex flex-col items-center gap-4 mt-auto">
        <button className="p-2 text-slate-400 hover:text-amber-400 transition-colors">
            <User size={24} />
        </button>
        <button className="p-2 text-slate-400 hover:text-red-400 transition-colors">
            <LogOut size={24} />
        </button>
      </div>
    </nav>
  );
};

export default Navigation;

import React from 'react';
import { GameMode } from '../types';
import { Bot, Users, Globe, Trophy, PlayCircle } from 'lucide-react';

interface DashboardProps {
  setMode: (mode: GameMode) => void;
  setView: (view: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setMode, setView }) => {
  const cards = [
    {
      id: 'pve',
      title: 'Jugar vs Bot',
      description: 'Desafía a la IA Gemini. Desde principiante hasta Gran Maestro.',
      icon: Bot,
      color: 'from-amber-600 to-amber-800',
      action: () => { setMode('pve'); setView('play'); }
    },
    {
      id: 'pvp',
      title: 'Multijugador Local',
      description: 'Juega contra un amigo en el mismo dispositivo.',
      icon: Users,
      color: 'from-blue-600 to-blue-800',
      action: () => { setMode('pvp'); setView('play'); }
    },
    {
      id: 'online',
      title: 'Jugar Online',
      description: 'Encuentra oponentes alrededor del mundo (Simulación).',
      icon: Globe,
      color: 'from-emerald-600 to-emerald-800',
      action: () => { alert("Funcionalidad Online próximamente."); }
    },
    {
      id: 'tournament',
      title: 'Torneos',
      description: 'Crea o únete a ligas de ajedrez competitivas.',
      icon: Trophy,
      color: 'from-purple-600 to-purple-800',
      action: () => { setView('tournaments'); }
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 md:p-12 animate-fade-in pb-24 md:pb-12">
      {/* Hero Section */}
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 drop-shadow-lg brand-font">
          MASTER CHESS
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
          La elegancia del ajedrez clásico fusionada con el poder de la Inteligencia Artificial.
        </p>
        <button 
            onClick={() => { setMode('pve'); setView('play'); }}
            className="mt-8 px-8 py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-full text-lg shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all hover:scale-105 flex items-center gap-2 mx-auto"
        >
            <PlayCircle /> Jugar Ahora
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div 
            key={card.id}
            onClick={card.action}
            className="group relative bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-amber-500/50 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 overflow-hidden"
          >
            {/* Background Glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.color} opacity-10 blur-2xl rounded-full -mr-10 -mt-10 group-hover:opacity-20 transition-opacity`}></div>
            
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
              <card.icon size={24} />
            </div>
            
            <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-amber-400 transition-colors">{card.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{card.description}</p>
          </div>
        ))}
      </div>
      
      {/* Footer Stats Mockup */}
      <div className="mt-16 border-t border-slate-800 pt-8 flex flex-wrap justify-center gap-8 md:gap-16 text-slate-500">
        <div className="text-center">
            <div className="text-2xl font-bold text-slate-300">12,403</div>
            <div className="text-xs uppercase tracking-wider">Partidas Hoy</div>
        </div>
        <div className="text-center">
            <div className="text-2xl font-bold text-slate-300">845</div>
            <div className="text-xs uppercase tracking-wider">Jugadores Online</div>
        </div>
         <div className="text-center">
            <div className="text-2xl font-bold text-slate-300">GM Bot</div>
            <div className="text-xs uppercase tracking-wider">Motor Activo</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

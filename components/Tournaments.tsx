import React from 'react';
import { Trophy, Plus, Calendar, Users } from 'lucide-react';

const Tournaments = () => {
  const tournaments = [
    { id: 1, name: "Copa de Verano 2024", players: "14/32", date: "Hoy, 18:00", prize: "$500 USD" },
    { id: 2, name: "Torneo Blitz Diario", players: "8/16", date: "En 20 min", prize: "Puntos Elite" },
    { id: 3, name: "Liga de Maestros", players: "100+", date: "Sáb, 10:00", prize: "$2000 USD" },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto p-6 animate-fade-in pb-24 md:pb-6">
       <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-amber-500 brand-font flex items-center gap-3">
                <Trophy className="text-amber-500" /> Torneos
            </h2>
            <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg flex items-center gap-2 text-sm transition-colors">
                <Plus size={16} /> Crear Torneo
            </button>
       </div>

       <div className="grid gap-4">
            {tournaments.map(t => (
                <div key={t.id} className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4 hover:border-amber-500/30 transition-colors">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="w-16 h-16 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-700">
                            <Trophy className="text-amber-600" size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-slate-100">{t.name}</h3>
                            <div className="flex gap-4 text-xs text-slate-400 mt-1">
                                <span className="flex items-center gap-1"><Users size={12}/> {t.players}</span>
                                <span className="flex items-center gap-1"><Calendar size={12}/> {t.date}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                        <div className="text-right">
                            <div className="text-xs text-slate-400">Premio</div>
                            <div className="font-bold text-amber-400">{t.prize}</div>
                        </div>
                        <button className="px-6 py-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg transition-colors">
                            Unirse
                        </button>
                    </div>
                </div>
            ))}
       </div>

       <div className="mt-12 text-center p-8 bg-slate-800/30 rounded-2xl border border-dashed border-slate-700">
            <h3 className="text-xl text-slate-300 mb-2">¿Quieres organizar tu propia liga?</h3>
            <p className="text-slate-500 mb-6 max-w-md mx-auto">Configura reglas personalizadas, control de tiempo y sistemas de emparejamiento suizo o eliminación directa.</p>
            <button className="text-amber-400 hover:text-amber-300 font-medium hover:underline">Configurar Liga Privada &rarr;</button>
       </div>
    </div>
  );
};

export default Tournaments;

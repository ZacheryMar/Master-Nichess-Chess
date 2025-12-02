import React from 'react';
import { GameSettings } from '../types';
import { Volume2, Monitor, Cpu, User, CheckCircle } from 'lucide-react';

interface SettingsPanelProps {
  settings: GameSettings;
  updateSettings: (newSettings: Partial<GameSettings>) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, updateSettings }) => {
  return (
    <div className="max-w-4xl mx-auto p-6 pb-24 md:pb-6 animate-fade-in">
      <h2 className="text-3xl font-bold mb-8 text-amber-500 brand-font flex items-center gap-3">
        <CheckCircle className="text-amber-500" />
        Configuración
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Section: General */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-4 text-slate-200 flex items-center gap-2">
            <User size={20} /> Perfil y General
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Nombre de Jugador</label>
              <input 
                type="text" 
                value={settings.playerName}
                onChange={(e) => updateSettings({ playerName: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>
             <div className="flex items-center justify-between">
              <span className="text-slate-300">Sonido</span>
              <button 
                onClick={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
                className={`w-12 h-6 rounded-full transition-colors flex items-center p-1 ${settings.soundEnabled ? 'bg-amber-500' : 'bg-slate-600'}`}
              >
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${settings.soundEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
             <div className="flex items-center justify-between">
              <span className="text-slate-300">Mostrar Ayudas (Hints)</span>
              <button 
                onClick={() => updateSettings({ showHints: !settings.showHints })}
                className={`w-12 h-6 rounded-full transition-colors flex items-center p-1 ${settings.showHints ? 'bg-amber-500' : 'bg-slate-600'}`}
              >
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${settings.showHints ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Section: Appearance */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6">
          <h3 className="text-xl font-semibold mb-4 text-slate-200 flex items-center gap-2">
            <Monitor size={20} /> Apariencia
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Tema del Tablero</label>
              <div className="grid grid-cols-2 gap-2">
                {['default', 'green', 'blue', 'glass'].map((theme) => (
                  <button
                    key={theme}
                    onClick={() => updateSettings({ boardTheme: theme as any })}
                    className={`px-3 py-2 rounded-lg text-sm border transition-all ${
                      settings.boardTheme === theme 
                        ? 'bg-amber-500/20 border-amber-500 text-amber-400' 
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    {theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </button>
                ))}
              </div>
            </div>

             <div>
              <label className="block text-sm text-slate-400 mb-2">Estilo de Piezas</label>
              <div className="grid grid-cols-3 gap-2">
                {['classic', 'modern', 'pixel'].map((theme) => (
                  <button
                    key={theme}
                    onClick={() => updateSettings({ pieceTheme: theme as any })}
                    className={`px-3 py-2 rounded-lg text-sm border transition-all ${
                      settings.pieceTheme === theme 
                        ? 'bg-amber-500/20 border-amber-500 text-amber-400' 
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    {theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section: AI Configuration */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 md:col-span-2">
          <h3 className="text-xl font-semibold mb-4 text-slate-200 flex items-center gap-2">
            <Cpu size={20} /> Configuración de IA (Gemini Bot)
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
              <label className="block text-sm text-slate-400 mb-2">Dificultad</label>
              <div className="space-y-2">
                {['easy', 'medium', 'hard', 'grandmaster'].map((diff) => (
                  <button
                    key={diff}
                    onClick={() => updateSettings({ difficulty: diff as any })}
                    className={`w-full text-left px-4 py-3 rounded-lg border flex justify-between items-center transition-all ${
                      settings.difficulty === diff 
                        ? 'bg-gradient-to-r from-amber-600 to-amber-500 border-amber-500 text-white shadow-lg shadow-amber-900/50' 
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    <span className="capitalize font-medium">{diff}</span>
                    {settings.difficulty === diff && <CheckCircle size={16} />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-400 mb-2">Personalidad del Bot</label>
              <div className="space-y-2">
                  {[
                    { id: 'polite', label: 'Caballeroso', desc: 'Formal y respetuoso.' },
                    { id: 'aggressive', label: 'Agresivo', desc: 'Competitivo, usa burlas.' },
                    { id: 'teacher', label: 'Maestro', desc: 'Explica errores y sugiere mejoras.' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => updateSettings({ aiPersonality: p.id as any })}
                      className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                        settings.aiPersonality === p.id
                          ? 'bg-amber-500/10 border-amber-500 text-amber-400' 
                          : 'bg-slate-900 border-slate-700 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      <div className="font-medium">{p.label}</div>
                      <div className="text-xs opacity-70">{p.desc}</div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SettingsPanel;

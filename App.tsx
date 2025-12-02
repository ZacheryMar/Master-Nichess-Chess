import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import GameArea from './components/GameArea';
import SettingsPanel from './components/SettingsPanel';
import Tournaments from './components/Tournaments';
import { ViewState, GameMode, GameSettings } from './types';

const App = () => {
  const [currentView, setView] = useState<ViewState>('home');
  const [gameMode, setGameMode] = useState<GameMode>(null);
  const [settings, setSettings] = useState<GameSettings>({
    difficulty: 'medium',
    showHints: false,
    soundEnabled: true,
    boardTheme: 'default',
    pieceTheme: 'classic',
    aiPersonality: 'teacher',
    playerName: 'Invitado'
  });

  const updateSettings = (newSettings: Partial<GameSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <Dashboard setMode={setGameMode} setView={setView} />;
      case 'play':
        return (
          <GameArea 
            mode={gameMode} 
            settings={settings} 
            onExit={() => { setView('home'); setGameMode(null); }} 
          />
        );
      case 'settings':
        return <SettingsPanel settings={settings} updateSettings={updateSettings} />;
      case 'tournaments':
        return <Tournaments />;
      default:
        return <Dashboard setMode={setGameMode} setView={setView} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-900 text-slate-200">
      <Navigation currentView={currentView} setView={setView} />
      
      <main className="flex-1 md:ml-24 overflow-y-auto min-h-screen relative">
        {/* Background Elements */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-900/10 blur-[120px] rounded-full"></div>
        </div>

        {renderContent()}
      </main>
    </div>
  );
};

export default App;

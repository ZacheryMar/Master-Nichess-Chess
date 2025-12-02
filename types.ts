export type GameMode = 'pve' | 'pvp' | 'online' | 'tournament' | null;

export type PieceTheme = 'classic' | 'modern' | 'pixel';
export type BoardTheme = 'default' | 'green' | 'blue' | 'glass';

export interface GameSettings {
  difficulty: 'easy' | 'medium' | 'hard' | 'grandmaster';
  showHints: boolean;
  soundEnabled: boolean;
  boardTheme: BoardTheme;
  pieceTheme: PieceTheme;
  aiPersonality: 'polite' | 'aggressive' | 'teacher';
  playerName: string;
}

export interface AnalysisResult {
  evaluation: string;
  bestMove?: string;
  explanation: string;
}

export type ViewState = 'home' | 'play' | 'settings' | 'tournaments';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Chess, Move, Square } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { GameMode, GameSettings } from '../types';
import { getAiMove, analyzePosition, getTauntOrAdvice } from '../services/gemini';
import { ArrowLeft, RefreshCw, MessageSquare, Cpu, Trophy } from 'lucide-react';

interface GameAreaProps {
  mode: GameMode;
  settings: GameSettings;
  onExit: () => void;
}

const GameArea: React.FC<GameAreaProps> = ({ mode, settings, onExit }) => {
  const [game, setGame] = useState(new Chess());
  const [fen, setFen] = useState(game.fen());
  const [aiThinking, setAiThinking] = useState(false);
  const [aiMessage, setAiMessage] = useState<string>("¡Buena suerte!");
  const [gameOverStatus, setGameOverStatus] = useState<string | null>(null);
  const [moveSquares, setMoveSquares] = useState<any>({});
  const [optionSquares, setOptionSquares] = useState<any>({});
  
  // Ref to prevent multiple AI calls
  const aiTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Sync FEN and Status
  useEffect(() => {
    setFen(game.fen());
    
    if (game.isGameOver()) {
        if (game.isCheckmate()) setGameOverStatus(`¡Jaque Mate! Ganador: ${game.turn() === 'w' ? 'Negras' : 'Blancas'}`);
        else if (game.isDraw()) setGameOverStatus("Tablas");
        else setGameOverStatus("Juego Terminado");
    } else {
        setGameOverStatus(null);
    }

    // Highlight Last Move & Check
    const history = game.history({ verbose: true });
    const newMoveSquares: any = {};
    
    if (history.length > 0) {
        const lastMove = history[history.length - 1];
        newMoveSquares[lastMove.from] = { backgroundColor: 'rgba(255, 255, 0, 0.4)' };
        newMoveSquares[lastMove.to] = { backgroundColor: 'rgba(255, 255, 0, 0.4)' };
    }

    if (game.inCheck()) {
        // Find King position
        const board = game.board();
        let kingSquare: string | undefined;
        board.forEach((row, rowIndex) => {
            row.forEach((piece, colIndex) => {
                if (piece && piece.type === 'k' && piece.color === game.turn()) {
                    // Convert 0-7, 0-7 to algebraic notation
                    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
                    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
                    kingSquare = `${files[colIndex]}${ranks[rowIndex]}`;
                }
            });
        });
        if (kingSquare) {
             newMoveSquares[kingSquare] = { backgroundColor: 'rgba(255, 0, 0, 0.5)' };
        }
    }
    setMoveSquares(newMoveSquares);

  }, [game]);

  // AI Turn Logic
  const makeAiMove = useCallback(async () => {
    if (game.isGameOver() || game.turn() === 'w') return; // Assuming AI plays black

    setAiThinking(true);
    setAiMessage("Pensando...");

    // Determine legal moves
    const possibleMoves = game.moves();
    if (possibleMoves.length === 0) return;

    // Use Gemini for move selection
    let moveStr = await getAiMove(game.fen(), possibleMoves, game.history(), settings);
    
    // Fallback if Gemini fails or returns invalid move
    if (!moveStr) {
      const randomIndex = Math.floor(Math.random() * possibleMoves.length);
      moveStr = possibleMoves[randomIndex];
    }

    // Apply AI move
    setGame((prevGame) => {
        const gameCopy = new Chess(prevGame.fen());
        try {
            gameCopy.move(moveStr!);
        } catch (e) {
            console.error("AI Move failed", e);
            // Fallback to random legal move if AI's move was invalid
            const fallbackMoves = gameCopy.moves();
            if(fallbackMoves.length > 0) gameCopy.move(fallbackMoves[0]);
        }
        return gameCopy;
    });

    setAiThinking(false);

    // Get commentary after move
    if (Math.random() > 0.6) {
        const comment = await getTauntOrAdvice(settings, game.fen());
        if (comment) setAiMessage(comment);
    }

  }, [game, settings]);

  // Trigger AI
  useEffect(() => {
    if (mode === 'pve' && game.turn() === 'b' && !game.isGameOver()) {
       // Clear any existing timeout
       if (aiTimeoutRef.current) clearTimeout(aiTimeoutRef.current);
       
       // Add a small delay for realism
       aiTimeoutRef.current = setTimeout(() => {
           makeAiMove();
       }, 500);
    }
    return () => {
        if (aiTimeoutRef.current) clearTimeout(aiTimeoutRef.current);
    }
  }, [game.fen(), mode]); // Depend on FEN to detect turn changes


  // Human Drop Logic
  const onDrop = (sourceSquare: Square, targetSquare: Square, piece: string) => {
    if (mode === 'pve' && game.turn() === 'b') return false; // Prevent moving during AI turn
    if (gameOverStatus) return false;

    // Create a copy to validate logic synchronously
    const gameCopy = new Chess(game.fen());
    let result = null;
    
    try {
      result = gameCopy.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: 'q', // Always promote to queen for simplicity
      });
    } catch (e) {
      return false;
    }

    // If move is valid, update state
    if (result) {
        setGame(gameCopy);
        return true;
    }
    return false;
  };

  // Click/Hover Logic for Valid Moves
  const onMouseOverSquare = (square: Square) => {
    if (gameOverStatus || (mode === 'pve' && game.turn() === 'b')) return;

    const moves = game.moves({ square: square, verbose: true });
    if (moves.length === 0) return;

    const newOptionSquares: any = {};
    moves.forEach((move) => {
      newOptionSquares[move.to] = {
        background:
          game.get(move.to) && game.get(move.to).color !== game.get(square).color
            ? "radial-gradient(circle, rgba(0,0,0,.1) 85%, transparent 85%)"
            : "radial-gradient(circle, rgba(0,0,0,.1) 25%, transparent 25%)",
        borderRadius: "50%",
      };
    });
    newOptionSquares[square] = {
      background: "rgba(255, 255, 0, 0.4)",
    };
    setOptionSquares(newOptionSquares);
  };

  const onMouseOutSquare = () => {
    setOptionSquares({});
  };

  const handleAnalysis = async () => {
    if(game.history().length === 0) return;
    setAiMessage("Analizando posición...");
    const lastMove = game.history()[game.history().length -1];
    const analysis = await analyzePosition(game.fen(), lastMove);
    setAiMessage(analysis);
  };

  const resetGame = () => {
    setGame(new Chess());
    setAiMessage("¡Nueva partida comenzada!");
    setGameOverStatus(null);
  };

  // Custom Board Styles based on settings
  const customBoardStyles: Record<string, { dark?: string; light?: string }> = {
    default: {},
    green: {
        dark: "#779954",
        light: "#e9edcc"
    },
    blue: {
        dark: "#4b7399",
        light: "#eae9d2"
    },
    glass: {
        dark: "rgba(255, 255, 255, 0.3)",
        light: "rgba(255, 255, 255, 0.1)"
    }
  };

  const currentTheme = customBoardStyles[settings.boardTheme] || {};

  return (
    <div className="flex flex-col md:flex-row h-full w-full max-w-6xl mx-auto items-start gap-6 p-4 pt-4 md:pt-10 pb-20 md:pb-4 animate-fade-in">
      
      {/* Sidebar / Info Panel */}
      <div className="w-full md:w-1/3 order-2 md:order-1 flex flex-col gap-4">
        <button 
            onClick={onExit}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-2"
        >
            <ArrowLeft size={20} /> Volver al Inicio
        </button>

        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white font-bold text-lg">
                        AI
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-100">Gemini Bot</h3>
                        <p className="text-xs text-amber-400 capitalize">{settings.difficulty} • {settings.aiPersonality}</p>
                    </div>
                </div>
                {aiThinking && <Cpu className="text-amber-400 animate-pulse" />}
            </div>
            
            <div className="bg-slate-900/50 rounded-xl p-4 min-h-[100px] border border-slate-700/50 mb-4 relative overflow-hidden">
                <div className="absolute top-2 left-2 opacity-10">
                    <MessageSquare size={40} />
                </div>
                <p className="text-sm text-slate-300 italic relative z-10">
                    "{aiMessage}"
                </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
                <button 
                    onClick={handleAnalysis}
                    disabled={aiThinking}
                    className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg text-sm transition-colors"
                >
                   <Cpu size={16} /> Analizar
                </button>
                 <button 
                    onClick={resetGame}
                    className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white py-2 rounded-lg text-sm transition-colors"
                >
                   <RefreshCw size={16} /> Reiniciar
                </button>
            </div>
        </div>

        {/* Move History */}
        <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 flex-1 overflow-hidden min-h-[200px]">
            <h4 className="text-slate-400 text-sm font-semibold mb-2 uppercase tracking-wider">Historial</h4>
            <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-300 max-h-[150px] overflow-y-auto custom-scrollbar">
                {game.history().map((move, i) => (
                    <span key={i} className={`p-1 rounded ${i % 2 === 0 ? 'bg-slate-700' : 'bg-slate-600'}`}>
                        {i % 2 === 0 ? `${Math.floor(i/2) + 1}.` : ''} {move}
                    </span>
                ))}
            </div>
        </div>
      </div>

      {/* Board Area */}
      <div className="w-full md:w-2/3 order-1 md:order-2 flex flex-col items-center">
        <div className="relative w-full max-w-[600px] aspect-square shadow-2xl rounded-lg overflow-hidden border-8 border-slate-800 bg-slate-800">
            {gameOverStatus && (
                <div className="absolute inset-0 z-20 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                    <div className="bg-slate-900 border border-amber-500 p-8 rounded-2xl text-center transform scale-110 shadow-2xl">
                        <Trophy className="w-16 h-16 text-amber-500 mx-auto mb-4" />
                        <h2 className="text-3xl font-bold text-white mb-2 brand-font">{gameOverStatus}</h2>
                        <button onClick={resetGame} className="mt-4 px-6 py-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-full transition-colors">
                            Jugar de Nuevo
                        </button>
                    </div>
                </div>
            )}
            
            <Chessboard 
                position={fen} 
                onPieceDrop={onDrop}
                onMouseOverSquare={onMouseOverSquare}
                onMouseOutSquare={onMouseOutSquare}
                boardOrientation="white"
                customSquareStyles={{
                    ...moveSquares,
                    ...optionSquares,
                }}
                customDarkSquareStyle={settings.boardTheme !== 'default' && settings.boardTheme !== 'glass' ? { backgroundColor: currentTheme.dark } : undefined}
                customLightSquareStyle={settings.boardTheme !== 'default' && settings.boardTheme !== 'glass' ? { backgroundColor: currentTheme.light } : undefined}
                customBoardStyle={ settings.boardTheme === 'glass' ? {
                     backgroundImage: 'linear-gradient(45deg, #1e293b 25%, #334155 25%, #334155 50%, #1e293b 50%, #1e293b 75%, #334155 75%, #334155 100%)',
                     backgroundSize: '20px 20px',
                     opacity: 0.9
                } : undefined}
                animationDuration={300}
            />
        </div>
        
        {/* Player Status */}
        <div className="w-full max-w-[600px] flex justify-between mt-4 px-2">
            <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-slate-500 flex items-center justify-center text-slate-900 font-bold text-xs">P1</div>
                 <span className="font-semibold text-slate-200">{settings.playerName} (Tú)</span>
            </div>
             <div className="flex items-center gap-2">
                 <span className="font-semibold text-slate-200">
                    {mode === 'pve' ? `Gemini (${settings.difficulty})` : 'Jugador 2'}
                 </span>
                 <div className="w-8 h-8 rounded-full bg-amber-600 border-2 border-amber-400 flex items-center justify-center text-white font-bold text-xs">P2</div>
            </div>
        </div>
      </div>

    </div>
  );
};

export default GameArea;
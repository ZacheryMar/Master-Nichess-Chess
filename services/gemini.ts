import { GoogleGenAI } from "@google/genai";
import { GameSettings } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const getAiMove = async (
  fen: string, 
  validMoves: string[], 
  history: string[], 
  settings: GameSettings
): Promise<string | null> => {
  const ai = getAiClient();
  if (!ai) return null;

  const prompt = `
    You are a chess engine playing as Black. 
    Current FEN: ${fen}.
    Valid moves: ${validMoves.join(', ')}.
    History: ${history.join(' ')}.
    Difficulty: ${settings.difficulty}.
    Personality: ${settings.aiPersonality}.
    
    Task: Pick the best move for Black from the 'Valid moves' list.
    
    IMPORTANT: Respond strictly with the move in SAN notation (e.g., "Nf3", "e5", "O-O"). 
    Do NOT use Markdown. Do NOT add explanations. ONLY the move string.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    let move = response.text?.trim();
    if (!move) return null;

    // Clean up response (remove code blocks, quotes, periods, bold markers)
    move = move.replace(/```(json|text)?/g, '').replace(/```/g, '').replace(/['".*]/g, '').trim();

    // Check if it's a valid move directly
    if (validMoves.includes(move)) {
      return move;
    }
    
    // Fallback: simple fuzzy match (e.g. if model says "Move: Nf3")
    const match = validMoves.find(m => move?.includes(m));
    if (match) return match;
    
    return null;
  } catch (error) {
    console.error("Gemini AI Move Error:", error);
    return null;
  }
};

export const analyzePosition = async (fen: string, lastMove: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "AI Service Unavailable";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze this chess position (FEN: ${fen}) after the move ${lastMove}. Briefly explain the strategic situation in 2 sentences. Be insightful like a Grandmaster commentator.`,
    });
    return response.text || "Analysis unavailable.";
  } catch (error) {
    return "Could not retrieve analysis.";
  }
};

export const getTauntOrAdvice = async (settings: GameSettings, fen: string): Promise<string> => {
    const ai = getAiClient();
    if (!ai) return "";
  
    const prompt = `
      You are playing chess against a human. 
      Personality: ${settings.aiPersonality} (e.g., if Teacher, be helpful. If Aggressive, be competitive).
      Current FEN: ${fen}.
      Give a very short (1 sentence) comment to the player.
    `;
  
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return response.text || "";
    } catch (e) {
      return "";
    }
  };
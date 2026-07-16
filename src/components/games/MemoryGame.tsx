import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCw, Star } from 'lucide-react';
import { UserType } from '../../types';

interface MemoryGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const CARDS_POOL = ['❤️', '💍', '🌟', '☕', '✈️', '🎈', '🎨', '🍕'];

export default function MemoryGame({ currentUser, ws, partnerOnline, onExit }: MemoryGameProps) {
  const [shuffledCards, setShuffledCards] = useState<string[]>([]);
  const [openedCards, setOpenedCards] = useState<number[]>([]);
  const [matchedCards, setMatchedCards] = useState<number[]>([]);
  const [turn, setTurn] = useState<'hamza' | 'anne'>('hamza');
  const [scores, setScores] = useState<Record<string, number>>({ hamza: 0, anne: 0 });
  const [gameStarted, setGameStarted] = useState(false);

  // Initialize Memory Game
  const initGame = (customCards?: string[]) => {
    let finalPool = customCards;
    if (!finalPool) {
      // Create and shuffle
      const doubled = [...CARDS_POOL, ...CARDS_POOL];
      finalPool = doubled.sort(() => Math.random() - 0.5);
    }
    setShuffledCards(finalPool);
    setOpenedCards([]);
    setMatchedCards([]);
    setTurn('hamza');
    setScores({ hamza: 0, anne: 0 });
    setGameStarted(true);
    return finalPool;
  };

  useEffect(() => {
    initGame();
  }, []);

  // Sync state over WebSockets
  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'memory' && data.state) {
          const s = data.state;
          if (s.shuffledCards && s.shuffledCards.length > 0) {
            setShuffledCards(s.shuffledCards);
          }
          setOpenedCards(s.openedCards || []);
          setMatchedCards(s.matchedCards || []);
          setTurn(s.turn || 'hamza');
          setScores(s.scores || { hamza: 0, anne: 0 });
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'memory' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws]);

  const sendState = (cards: string[], opened: number[], matched: number[], activeTurn: 'hamza' | 'anne', currentScores: Record<string, number>) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'memory',
        state: { shuffledCards: cards, openedCards: opened, matchedCards: matched, turn: activeTurn, scores: currentScores }
      }));
    }
  };

  const handleCardClick = (idx: number) => {
    // If partner online, check if it is my turn
    if (partnerOnline && turn !== currentUser) return;

    if (openedCards.length >= 2 || matchedCards.includes(idx) || openedCards.includes(idx)) return;

    const nextOpened = [...openedCards, idx];
    setOpenedCards(nextOpened);
    sendState(shuffledCards, nextOpened, matchedCards, turn, scores);

    if (nextOpened.length === 2) {
      const [first, second] = nextOpened;
      if (shuffledCards[first] === shuffledCards[second]) {
        // MATCH!
        const nextMatched = [...matchedCards, first, second];
        const nextScores = { ...scores, [turn]: scores[turn] + 1 };
        setMatchedCards(nextMatched);
        setScores(nextScores);
        setOpenedCards([]);
        
        // Keep turn if matched!
        sendState(shuffledCards, [], nextMatched, turn, nextScores);
      } else {
        // NO MATCH!
        setTimeout(() => {
          const nextTurn = turn === 'hamza' ? 'anne' : 'hamza';
          setOpenedCards([]);
          setTurn(nextTurn);
          sendState(shuffledCards, [], matchedCards, nextTurn, scores);
        }, 1200);
      }
    }
  };

  const handleRestart = () => {
    const freshCards = initGame();
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'memory',
        state: { shuffledCards: freshCards, openedCards: [], matchedCards: [], turn: 'hamza', scores: { hamza: 0, anne: 0 } }
      }));
    }
  };

  const victory = gameStarted && matchedCards.length > 0 && matchedCards.length === shuffledCards.length;

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div>
          <h3 className="font-display font-bold text-2xl text-gold">Memories Pair Match</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {partnerOnline ? '🟢 Connected with partner (Sync live!)' : '💻 Solo Play'}
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white/5 px-4 py-1.5 rounded-full border border-white/10 text-xs">
          <span className={turn === 'hamza' ? 'text-gold font-bold' : 'text-gray-400'}>Hamza: {scores.hamza}</span>
          <span className="text-gray-500">|</span>
          <span className={turn === 'anne' ? 'text-gold font-bold' : 'text-gray-400'}>Anne: {scores.anne}</span>
        </div>
      </div>

      {partnerOnline && !victory && (
        <p className="text-xs font-mono text-amber-400 animate-pulse">
          {turn === currentUser ? "✨ Your Turn to Flip! Choose two cards." : "⏳ Partner's Turn! Watch their flips."}
        </p>
      )}

      {victory ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gold/10 p-6 rounded-3xl border border-gold/25 space-y-4 max-w-md mx-auto"
        >
          <Star className="w-12 h-12 text-gold animate-spin mx-auto" />
          <h4 className="font-display font-bold text-lg text-white">Infinite Harmony! 🎉</h4>
          <p className="text-xs text-gray-300 leading-relaxed font-sans">
            You matched all memory pairs! Hamza and Anne’s connection is flawless.
            Winner: <span className="font-bold text-gold uppercase">{scores.hamza > scores.anne ? 'Hamza' : scores.anne > scores.hamza ? 'Anne' : 'Draw'}</span>!
          </p>
          <button
            onClick={handleRestart}
            className="px-5 py-2.5 bg-gold text-dark-bg font-bold rounded-xl text-xs font-mono uppercase tracking-wider cursor-pointer"
          >
            Play Again
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-4 gap-3 w-80 h-80 mx-auto pt-2">
          {shuffledCards.map((emo, idx) => {
            const isOpen = openedCards.includes(idx) || matchedCards.includes(idx);
            return (
              <button
                key={idx}
                onClick={() => handleCardClick(idx)}
                disabled={isOpen || (partnerOnline && turn !== currentUser)}
                className={`w-full h-full rounded-2xl flex items-center justify-center text-3xl transition-all cursor-pointer shadow-lg duration-300 border ${
                  isOpen
                    ? 'bg-gradient-to-tr from-[#12081a] to-dark-bg border-gold/40'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                {isOpen ? emo : <span className="text-gold font-bold text-lg">?</span>}
              </button>
            );
          })}
        </div>
      )}

      {!victory && (
        <div className="flex justify-center pt-2">
          <button
            onClick={handleRestart}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-xs text-white border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Restart Cards
          </button>
        </div>
      )}
    </div>
  );
}

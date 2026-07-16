import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, RefreshCw, Sparkles, HelpCircle, User } from 'lucide-react';
import { UserType } from '../../types';

interface QuestionsGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const QUESTIONS = [
  { question: 'What was your exact first impression of me when we started speaking? 💭', category: 'Nostalgia' },
  { question: 'If our relationship was a Studio Ghibli movie, what would the storyline be? 🌸', category: 'Whimsical' },
  { question: 'What is a tiny habit of mine that never fails to make you smile? 🥰', category: 'Sweet' },
  { question: 'If we could teleport to any restaurant in the world right now for dinner, where are we going? ✈️', category: 'Travel' },
  { question: 'What is your absolute biggest dream for us over the next 5 years? 💍', category: 'Future' },
  { question: 'If we opened a small coffee shop together, who would be the barista and what would our signature drink be? ☕', category: 'Playful' },
  { question: 'Describe your perfect physical reunion day with me, from morning to night. 🌅', category: 'Romantic' },
  { question: 'What is the most comforting thing I’ve said to you when you were feeling down? 🥺', category: 'Comfort' },
  { question: 'If you had to pick a song that perfectly represents my personality, what is it? 🎵', category: 'Music' },
  { question: 'What is a childhood memory of yours that you wish I could have experienced with you? 🧸', category: 'Nostalgia' },
  { question: 'What’s a dream you had about us that made you wake up feeling incredibly warm? 🌟', category: 'Dreams' },
  { question: 'If we could spend an entire year anywhere in the world together, rent-free, where is it? 🏡', category: 'Future' },
  { question: 'What does your soul feel like when you hear my voice after a long, stressful day? 💕', category: 'Sweet' },
  { question: 'If we could build a custom room in our future home, what special details would it have? 🍿', category: 'Future' },
  { question: 'What is the most attractive thing about my heart or personality to you? ✨', category: 'Romantic' },
  { question: 'If we could share a magical talent or superpower together, what would it be? 🦸‍♀️', category: 'Whimsical' },
  { question: 'What was the exact moment you realized you had fallen completely in love with me? ❤️', category: 'Nostalgia' },
  { question: 'How has our long-distance journey made our bond stronger than regular couples? 💪', category: 'Strength' },
  { question: 'If we had a tiny greenhouse, what flowers or herbs would we plant together first? 🌿', category: 'Playful' },
  { question: 'What is a quirky habit of yours that you can’t wait to show me in person? 🤪', category: 'Playful' },
  { question: 'What’s the first thing you want us to do when we finally stand in the same room? 🫂', category: 'Romantic' }
];

export default function QuestionsGame({ currentUser, ws, partnerOnline, onExit }: QuestionsGameProps) {
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Sync state with partner
  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'questions' && data.state) {
          setIndex(data.state.index);
          setIsFlipped(data.state.isFlipped);
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    // Request initial state
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'questions' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws]);

  const sendState = (newIndex: number, newFlipped: boolean) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'questions',
        state: { index: newIndex, isFlipped: newFlipped }
      }));
    }
  };

  const handleNext = () => {
    const nextIdx = (index + 1) % QUESTIONS.length;
    setIndex(nextIdx);
    setIsFlipped(false);
    sendState(nextIdx, false);
  };

  const handlePrev = () => {
    const prevIdx = (index - 1 + QUESTIONS.length) % QUESTIONS.length;
    setIndex(prevIdx);
    setIsFlipped(false);
    sendState(prevIdx, false);
  };

  const toggleFlip = () => {
    const nextFlipped = !isFlipped;
    setIsFlipped(nextFlipped);
    sendState(index, nextFlipped);
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div>
          <h3 className="font-display font-bold text-2xl text-gold">Our 21 Questions</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {partnerOnline ? '🟢 Connected with partner (Sync live!)' : '💻 Solo Mode (Join to sync)'}
          </p>
        </div>
        <span className="text-xs bg-pink-500/10 text-pink-400 border border-pink-500/20 px-3 py-1 rounded-full font-mono uppercase tracking-widest">
          {QUESTIONS[index].category}
        </span>
      </div>

      {/* 3D Card Container */}
      <div className="w-full max-w-sm h-72 mx-auto cursor-pointer" onClick={toggleFlip} style={{ perspective: '1200px' }}>
        <motion.div
          className="relative w-full h-full text-center"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Card Front */}
          <div
            className="absolute inset-0 w-full h-full rounded-3xl border-2 border-gold/30 p-8 flex flex-col justify-between items-center shadow-2xl bg-gradient-to-tr from-[#15100a] via-[#231b0f] to-dark-bg"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="text-[10px] font-mono text-gray-500">
              Card {index + 1} of {QUESTIONS.length}
            </div>
            <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20">
              <HelpCircle className="w-7 h-7 text-gold" />
            </div>
            <p className="font-display font-medium text-lg text-white">Click to reveal the romantic question</p>
            <div className="text-[10px] font-mono text-gold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-gold" /> Tap Card to Flip
            </div>
          </div>

          {/* Card Back */}
          <div
            className="absolute inset-0 w-full h-full rounded-3xl border-2 border-pink-500/30 p-8 flex flex-col justify-between items-center shadow-2xl bg-gradient-to-tr from-[#1a0f18] via-[#2a1324] to-dark-bg"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="text-[10px] font-mono text-gray-500">
              Category: {QUESTIONS[index].category}
            </div>
            <p className="font-serif italic text-md md:text-lg text-gray-100 text-center leading-relaxed px-4 my-auto">
              "{QUESTIONS[index].question}"
            </p>
            <div className="text-[10px] font-mono text-pink-400 flex items-center gap-1">
              <Heart className="w-3 h-3 fill-current animate-pulse" /> Take turns answering
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex justify-center gap-3 pt-2">
        <button
          onClick={handlePrev}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold cursor-pointer text-gray-300"
        >
          Previous Card
        </button>
        <button
          onClick={handleNext}
          className="px-5 py-2 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-semibold rounded-xl text-xs font-mono uppercase tracking-wider hover:shadow-lg hover:shadow-gold/10 cursor-pointer active:scale-95"
        >
          Next Card Draw
        </button>
      </div>
    </div>
  );
}

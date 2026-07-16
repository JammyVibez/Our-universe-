import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Flame, RefreshCw, Heart, Sparkles } from 'lucide-react';
import { UserType } from '../../types';

interface TruthOrDareGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const TRUTHS = [
  'What is your absolute biggest fear regarding our long distance relationship? 🥺',
  'What is the last thing you searched on your phone that you’d be embarrassed if I saw? 🤭',
  'What is a secret dream or fantasy you have about us meeting up next? 💍',
  'When we have our first fight, what do you think it will be about? ⚔️',
  'What is the most attractive physical trait of mine in your eyes? 😍',
  'Have you ever re-read our old chat messages when you were missing me? 🥺',
  'What is one thing about my culture or background you are most excited to learn? 🌍',
  'What is a song that instantly makes you think of me and feel butterflies? 🦋',
  'If you could change one minor habit of mine, what would it be? 🙈',
  'What’s the sweetest thing I’ve ever done that literally made you tear up? 💕'
];

const DARES = [
  'Record a 15-second silly voice note singing a love song and send it in our chat right now! 🎙️',
  'Send a picture of the exact room or view you are looking at right this second! 📸',
  'Write a short, beautiful poem of exactly 4 lines praising my eyes or smile! 📝',
  'Post a sweet selfie in our scrapbook with a funny custom tag! 🤪',
  'Speak in an exaggerated British or French accent for the next 10 minutes on call! 🗣️',
  'Text me "I am head over heels in love with you!" in your local native language! 🌍',
  'Do 10 jumping jacks while saying my name out loud each time! 🏃‍♂️',
  'Open your camera and make your most dramatic happy crying face! 😭',
  'Drink a full glass of water without stopping and send a "Done!" sticker! 🥛',
  'Send me the third photo in your camera roll right now! 🖼️'
];

export default function TruthOrDareGame({ currentUser, ws, partnerOnline, onExit }: TruthOrDareGameProps) {
  const [selectedType, setSelectedType] = useState<'truth' | 'dare' | null>(null);
  const [promptIndex, setPromptIndex] = useState(0);
  const [completed, setCompleted] = useState<boolean | null>(null);

  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'truthordare' && data.state) {
          setSelectedType(data.state.selectedType);
          setPromptIndex(data.state.promptIndex);
          setCompleted(data.state.completed);
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'truthordare' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws]);

  const sendState = (type: 'truth' | 'dare' | null, idx: number, isDone: boolean | null) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'truthordare',
        state: { selectedType: type, promptIndex: idx, completed: isDone }
      }));
    }
  };

  const handleChoice = (type: 'truth' | 'dare') => {
    const list = type === 'truth' ? TRUTHS : DARES;
    const randomIdx = Math.floor(Math.random() * list.length);
    setSelectedType(type);
    setPromptIndex(randomIdx);
    setCompleted(null);
    sendState(type, randomIdx, null);
  };

  const handleStatus = (status: boolean) => {
    setCompleted(status);
    sendState(selectedType, promptIndex, status);
  };

  const handleReset = () => {
    setSelectedType(null);
    setPromptIndex(0);
    setCompleted(null);
    sendState(null, 0, null);
  };

  const activePrompt = selectedType === 'truth' ? TRUTHS[promptIndex] : selectedType === 'dare' ? DARES[promptIndex] : '';

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div>
          <h3 className="font-display font-bold text-2xl text-gold">Truth or Dare</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {partnerOnline ? '🟢 Linked with partner' : '💻 Solo Mode'}
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!selectedType ? (
          <motion.div
            key="selection"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-4"
          >
            <button
              onClick={() => handleChoice('truth')}
              className="glass-card rounded-3xl p-8 border border-white/10 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5 transition-all text-center flex flex-col items-center gap-4 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-white">Truth</h4>
                <p className="text-xs text-gray-400 mt-1">Deep confessions & sweet raw honesty.</p>
              </div>
            </button>

            <button
              onClick={() => handleChoice('dare')}
              className="glass-card rounded-3xl p-8 border border-white/10 hover:border-orange-500/30 hover:shadow-xl hover:shadow-orange-500/5 transition-all text-center flex flex-col items-center gap-4 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 text-orange-400">
                <Flame className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-white">Dare</h4>
                <p className="text-xs text-gray-400 mt-1">Silly actions & sweet active play.</p>
              </div>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="active"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full max-w-md mx-auto space-y-6"
          >
            {/* 3D Prompt card */}
            <div className={`rounded-3xl border-2 p-8 flex flex-col justify-between min-h-60 shadow-2xl relative bg-gradient-to-tr ${
              selectedType === 'truth'
                ? 'border-blue-500/20 from-blue-950/20 via-blue-900/10 to-dark-bg shadow-blue-500/5'
                : 'border-orange-500/20 from-orange-950/20 via-orange-900/10 to-dark-bg shadow-orange-500/5'
            }`}>
              <span className={`text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border mx-auto w-fit ${
                selectedType === 'truth'
                  ? 'bg-blue-500/10 text-blue-400 border-blue-500/15'
                  : 'bg-orange-500/10 text-orange-400 border-orange-500/15'
              }`}>
                {selectedType}
              </span>

              <p className="font-serif italic text-md md:text-lg text-gray-200 py-6 leading-relaxed px-4">
                "{activePrompt}"
              </p>

              {completed === null ? (
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => handleStatus(false)}
                    className="px-4 py-1.5 rounded-lg text-xs bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer"
                  >
                    Skip
                  </button>
                  <button
                    onClick={() => handleStatus(true)}
                    className="px-4 py-1.5 rounded-lg text-xs bg-gold text-dark-bg font-bold font-mono uppercase tracking-wider hover:opacity-90 cursor-pointer"
                  >
                    Done!
                  </button>
                </div>
              ) : (
                <div className="text-xs font-mono">
                  {completed ? (
                    <span className="text-green-400 flex items-center justify-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Completed! Sweet point added.
                    </span>
                  ) : (
                    <span className="text-yellow-500">Skipped this prompt. Let's do another!</span>
                  )}
                </div>
              )}
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-gray-300 font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Select Different Choice
              </button>
              <button
                onClick={() => handleChoice(selectedType)}
                className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs text-white font-mono uppercase tracking-wider cursor-pointer"
              >
                Next {selectedType} Prompt
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

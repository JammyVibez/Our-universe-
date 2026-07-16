import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, RefreshCw, Heart, Sparkles } from 'lucide-react';
import { UserType } from '../../types';

interface WouldYouRatherGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const PROMPTS = [
  {
    optionA: 'Spend 1 whole month together in a cozy mountain cabin in Switzerland 🏔️',
    optionB: 'Spend 2 weeks together in a luxurious overwater villa in the Maldives 🏝️',
  },
  {
    optionA: 'Have a 12-hour timezone difference but have high-speed virtual meetings daily 📶',
    optionB: 'Have only a 2-hour timezone difference but can only call once a week 📞',
  },
  {
    optionA: 'Only be able to communicate via handwritten snail mail letters for 3 months 📝',
    optionB: 'Only be able to communicate via short 10-second voice notes for 3 months 🎙️',
  },
  {
    optionA: 'Wake up to a beautifully custom-made 10-minute audio greeting from me daily ☀️',
    optionB: 'Fall asleep to a direct 30-minute comforting bedtime video call daily 🌙',
  },
  {
    optionA: 'Get a giant matching fine line tattoo somewhere subtle together 🎨',
    optionB: 'Get beautiful custom matching initial-engraved rings to wear daily 💍',
  },
  {
    optionA: 'Sit in complete comfortable silence during a 4-hour video call while working 💻',
    optionB: 'Play competitive online video games together for 4 hours while calling 🎮',
  },
  {
    optionA: 'Have a beautiful beachside candlelit picnic prepared by me 🍷',
    optionB: 'Have an energetic late-night karaoke session with street food 🎤',
  }
];

export default function WouldYouRatherGame({ currentUser, ws, partnerOnline, onExit }: WouldYouRatherGameProps) {
  const [promptIdx, setPromptIdx] = useState(0);
  const [myChoice, setMyChoice] = useState<'A' | 'B' | null>(null);
  const [partnerChoice, setPartnerChoice] = useState<'A' | 'B' | null>(null);

  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'wouldyourather' && data.state) {
          setPromptIdx(data.state.promptIdx);
          const choices = data.state.choices || {};
          const partnerName = currentUser === 'hamza' ? 'anne' : 'hamza';
          setPartnerChoice(choices[partnerName] || null);
          setMyChoice(choices[currentUser] || null);
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'wouldyourather' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws, currentUser]);

  const sendState = (idx: number, choices: Record<string, 'A' | 'B' | null>) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'wouldyourather',
        state: { promptIdx: idx, choices }
      }));
    }
  };

  const handleChoose = (choice: 'A' | 'B') => {
    setMyChoice(choice);
    const choices = {
      [currentUser]: choice,
      [currentUser === 'hamza' ? 'anne' : 'hamza']: partnerChoice,
    };
    sendState(promptIdx, choices);
  };

  const handleNext = () => {
    const nextIdx = (promptIdx + 1) % PROMPTS.length;
    setPromptIdx(nextIdx);
    setMyChoice(null);
    setPartnerChoice(null);
    sendState(nextIdx, {});
  };

  const handleReset = () => {
    setMyChoice(null);
    setPartnerChoice(null);
    sendState(promptIdx, {});
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div>
          <h3 className="font-display font-bold text-2xl text-gold">Would You Rather</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {partnerOnline ? '🟢 Connected with partner' : '💻 Solo Mode'}
          </p>
        </div>
        <span className="text-xs bg-purple-500/10 text-purple-400 border border-purple-500/20 px-3 py-1 rounded-full font-mono uppercase tracking-widest">
          COUPLE EDITION
        </span>
      </div>

      <div className="w-full max-w-lg mx-auto space-y-6 pt-2">
        <p className="text-xs font-mono text-gray-400">SELECT YOUR IDEAL OPTION</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Option A */}
          <button
            onClick={() => handleChoose('A')}
            className={`rounded-3xl border-2 p-6 flex flex-col justify-between min-h-48 text-left transition-all relative cursor-pointer ${
              myChoice === 'A'
                ? 'border-blue-500/40 bg-blue-950/20 shadow-lg'
                : 'border-white/10 bg-white/5 hover:border-white/20'
            }`}
          >
            <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/15">
              Option A
            </span>
            <p className="text-sm font-semibold text-white leading-relaxed pt-4">
              {PROMPTS[promptIdx].optionA}
            </p>
            {myChoice === 'A' && (
              <span className="text-[10px] font-mono text-emerald-400 self-end mt-2 flex items-center gap-1">
                ✔️ Your Choice
              </span>
            )}
          </button>

          {/* Option B */}
          <button
            onClick={() => handleChoose('B')}
            className={`rounded-3xl border-2 p-6 flex flex-col justify-between min-h-48 text-left transition-all relative cursor-pointer ${
              myChoice === 'B'
                ? 'border-pink-500/40 bg-pink-950/20 shadow-lg'
                : 'border-white/10 bg-white/5 hover:border-white/20'
            }`}
          >
            <span className="text-[10px] font-mono text-pink-400 uppercase tracking-widest bg-pink-500/10 px-2.5 py-1 rounded-full border border-pink-500/15">
              Option B
            </span>
            <p className="text-sm font-semibold text-white leading-relaxed pt-4">
              {PROMPTS[promptIdx].optionB}
            </p>
            {myChoice === 'B' && (
              <span className="text-[10px] font-mono text-emerald-400 self-end mt-2 flex items-center gap-1">
                ✔️ Your Choice
              </span>
            )}
          </button>
        </div>

        {/* Live Voting Sync Board */}
        <div className="glass-card rounded-2xl border border-white/10 p-5 flex justify-around items-center">
          <div className="text-center space-y-1">
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">{currentUser.toUpperCase()} (YOU)</p>
            <div className="text-sm font-semibold">
              {myChoice ? (
                <span className="text-gold">Option {myChoice}</span>
              ) : (
                <span className="text-gray-500">Choosing...</span>
              )}
            </div>
          </div>

          <div className="h-8 w-px bg-white/10" />

          <div className="text-center space-y-1">
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">
              {currentUser === 'hamza' ? 'ANNE' : 'HAMZA'}
            </p>
            <div className="text-sm font-semibold">
              {partnerOnline ? (
                partnerChoice ? (
                  <span className="text-gold">Option {partnerChoice}</span>
                ) : (
                  <span className="text-gray-400">Thinking...</span>
                )
              ) : (
                <span className="text-gray-600 font-mono text-xs">Offline</span>
              )}
            </div>
          </div>
        </div>

        {myChoice && partnerChoice && (
          <div className="text-sm font-sans font-medium text-center">
            {myChoice === partnerChoice ? (
              <span className="text-pink-400 flex items-center justify-center gap-1 animate-bounce">
                💖 Absolute soulmates! You chose the exact same thing!
              </span>
            ) : (
              <span className="text-gray-400">
                Opposites attract! You can talk about why you picked differently on your next call!
              </span>
            )}
          </div>
        )}

        <div className="flex justify-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-gray-300 font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Clear Choices
          </button>
          <button
            onClick={handleNext}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-gold to-gold-light text-dark-bg font-semibold text-xs font-mono uppercase tracking-wider hover:shadow-lg cursor-pointer"
          >
            Next Choice Card
          </button>
        </div>
      </div>
    </div>
  );
}

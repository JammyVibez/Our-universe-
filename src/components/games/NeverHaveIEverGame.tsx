import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, RefreshCw, Sparkles, Check, X } from 'lucide-react';
import { UserType } from '../../types';

interface NeverHaveIEverGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const PROMPTS = [
  'Never have I ever fallen asleep while on a video call with you. 😴',
  'Never have I ever cried because I missed you so much. 🥺',
  'Never have I ever stalked your old social media photos before we officially started dating. 🔍',
  'Never have I ever planned out our full wedding itinerary in my head. 💍',
  'Never have I ever sent you a message and then deleted it immediately out of nervousness. 🙈',
  'Never have I ever bought something just because it reminded me of you. 🎁',
  'Never have I ever listened to a song on repeat because you recommended it. 🎧',
  'Never have I ever practiced saying "I love you" in front of a mirror before telling you. 🗣️',
  'Never have I ever smelled a piece of clothing or item because it had your scent or reminded me of you. 🌸',
  'Never have I ever smiled at my phone like a fool in public while reading your text. 📱'
];

export default function NeverHaveIEverGame({ currentUser, ws, partnerOnline, onExit }: NeverHaveIEverGameProps) {
  const [promptIdx, setPromptIdx] = useState(0);
  const [myVote, setMyVote] = useState<'have' | 'never' | null>(null);
  const [partnerVote, setPartnerVote] = useState<'have' | 'never' | null>(null);

  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'neverhaveiever' && data.state) {
          setPromptIdx(data.state.promptIdx);
          
          // Decode vote based on sender
          const votes = data.state.votes || {};
          const partnerName = currentUser === 'hamza' ? 'anne' : 'hamza';
          setPartnerVote(votes[partnerName] || null);
          setMyVote(votes[currentUser] || null);
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'neverhaveiever' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws, currentUser]);

  const sendState = (idx: number, votes: Record<string, 'have' | 'never' | null>) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'neverhaveiever',
        state: { promptIdx: idx, votes }
      }));
    }
  };

  const handleVote = (choice: 'have' | 'never') => {
    setMyVote(choice);
    const votes = {
      [currentUser]: choice,
      [currentUser === 'hamza' ? 'anne' : 'hamza']: partnerVote,
    };
    sendState(promptIdx, votes);
  };

  const handleNext = () => {
    const nextIdx = (promptIdx + 1) % PROMPTS.length;
    setPromptIdx(nextIdx);
    setMyVote(null);
    setPartnerVote(null);
    sendState(nextIdx, {});
  };

  const handleReset = () => {
    setMyVote(null);
    setPartnerVote(null);
    sendState(promptIdx, {});
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div>
          <h3 className="font-display font-bold text-2xl text-gold">Never Have I Ever</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {partnerOnline ? '🟢 Connected with partner (Sync live!)' : '💻 Solo Mode'}
          </p>
        </div>
      </div>

      <div className="w-full max-w-md mx-auto space-y-6 pt-2">
        <div className="rounded-3xl border-2 border-pink-500/10 p-8 min-h-56 flex flex-col justify-between shadow-xl bg-gradient-to-tr from-[#160d1b] via-[#22102e] to-dark-bg relative">
          <div className="text-[10px] font-mono text-gray-500">
            Prompt {promptIdx + 1} of {PROMPTS.length}
          </div>

          <p className="font-serif italic text-md md:text-lg text-gray-100 py-6 leading-relaxed">
            "{PROMPTS[promptIdx]}"
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => handleVote('have')}
              className={`px-6 py-2.5 rounded-xl border font-semibold text-xs transition-all cursor-pointer ${
                myVote === 'have'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
              }`}
            >
              I Have 👍
            </button>
            <button
              onClick={() => handleVote('never')}
              className={`px-6 py-2.5 rounded-xl border font-semibold text-xs transition-all cursor-pointer ${
                myVote === 'never'
                  ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
              }`}
            >
              I Never Have 👎
            </button>
          </div>
        </div>

        {/* Live Sync Status Display */}
        <div className="glass-card rounded-2xl border border-white/10 p-5 flex justify-around items-center">
          <div className="text-center space-y-1">
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">{currentUser.toUpperCase()} (YOU)</p>
            <div className="text-sm font-semibold">
              {myVote ? (
                <span className={myVote === 'have' ? 'text-emerald-400' : 'text-rose-400'}>
                  {myVote === 'have' ? 'I Have 👍' : 'I Never 👎'}
                </span>
              ) : (
                <span className="text-gray-500">Waiting...</span>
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
                partnerVote ? (
                  <span className={partnerVote === 'have' ? 'text-emerald-400' : 'text-rose-400'}>
                    {partnerVote === 'have' ? 'I Have 👍' : 'I Never 👎'}
                  </span>
                ) : (
                  <span className="text-gray-400">Thinking...</span>
                )
              ) : (
                <span className="text-gray-600 font-mono text-xs">Offline</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-gray-300 font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Clear Votes
          </button>
          <button
            onClick={handleNext}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-gold to-gold-light text-dark-bg font-semibold text-xs font-mono uppercase tracking-wider hover:shadow-lg cursor-pointer"
          >
            Next Prompt
          </button>
        </div>
      </div>
    </div>
  );
}

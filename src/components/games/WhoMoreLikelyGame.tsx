import React, { useState, useEffect } from 'react';
import { RefreshCw, Users, Heart } from 'lucide-react';
import { UserType } from '../../types';

interface WhoMoreLikelyGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const STATEMENTS = [
  'Who is more likely to fall asleep first during a movie night? 🍿',
  'Who is more likely to lose their phone or keys in the house? 🔑',
  'Who is more likely to spend all their money on a delicious meal? 🍗',
  'Who is more likely to initiate a spontaneous video call? 📱',
  'Who is more likely to shed tears during a romantic movie? 🥺',
  'Who is more likely to get lost even when using Google Maps? 🗺️',
  'Who is more likely to cook an experimental recipe that turns out amazing? 🍳',
  'Who is more likely to be the protective one in the relationship? 🛡️',
  'Who is more likely to plan out every detail of our physical reunions? ✈️',
  'Who is more likely to stay up late writing poetry or letters? 📝'
];

export default function WhoMoreLikelyGame({ currentUser, ws, partnerOnline, onExit }: WhoMoreLikelyGameProps) {
  const [index, setIndex] = useState(0);
  const [myVote, setMyVote] = useState<'hamza' | 'anne' | null>(null);
  const [partnerVote, setPartnerVote] = useState<'hamza' | 'anne' | null>(null);

  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'whomorelikely' && data.state) {
          setIndex(data.state.index);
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
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'whomorelikely' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws, currentUser]);

  const sendState = (newIdx: number, votes: Record<string, 'hamza' | 'anne' | null>) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'whomorelikely',
        state: { index: newIdx, votes }
      }));
    }
  };

  const handleVote = (choice: 'hamza' | 'anne') => {
    setMyVote(choice);
    const votes = {
      [currentUser]: choice,
      [currentUser === 'hamza' ? 'anne' : 'hamza']: partnerVote,
    };
    sendState(index, votes);
  };

  const handleNext = () => {
    const nextIdx = (index + 1) % STATEMENTS.length;
    setIndex(nextIdx);
    setMyVote(null);
    setPartnerVote(null);
    sendState(nextIdx, {});
  };

  const handleReset = () => {
    setMyVote(null);
    setPartnerVote(null);
    sendState(index, {});
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div>
          <h3 className="font-display font-bold text-2xl text-gold">Who's More Likely?</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {partnerOnline ? '🟢 Connected with partner (Sync live!)' : '💻 Solo Mode'}
          </p>
        </div>
      </div>

      <div className="w-full max-w-md mx-auto space-y-6 pt-2">
        {/* Statement Display Panel */}
        <div className="rounded-3xl border-2 border-pink-500/10 p-8 min-h-52 flex flex-col justify-between shadow-xl bg-gradient-to-tr from-[#1b0d16] via-[#2d1223] to-dark-bg relative">
          <div className="text-[10px] font-mono text-gray-500">
            Statement {index + 1} of {STATEMENTS.length}
          </div>

          <p className="font-display font-medium text-lg text-white py-6 leading-relaxed px-4">
            "{STATEMENTS[index]}"
          </p>

          {/* Voting Buttons */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => handleVote('hamza')}
              className={`px-5 py-2.5 rounded-xl border font-semibold text-xs transition-all cursor-pointer ${
                myVote === 'hamza'
                  ? 'bg-amber-500/10 text-gold border-amber-500/30'
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
              }`}
            >
              🙋‍♂️ Hamza
            </button>
            <button
              onClick={() => handleVote('anne')}
              className={`px-5 py-2.5 rounded-xl border font-semibold text-xs transition-all cursor-pointer ${
                myVote === 'anne'
                  ? 'bg-pink-500/10 text-pink-400 border-pink-500/30'
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
              }`}
            >
              🙋‍♀️ Anne
            </button>
          </div>
        </div>

        {/* Voting board indicators */}
        <div className="glass-card rounded-2xl border border-white/10 p-5 flex justify-around items-center">
          <div className="text-center space-y-1">
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">{currentUser.toUpperCase()} (YOU)</p>
            <div className="text-sm font-semibold capitalize">
              {myVote ? (
                <span className={myVote === 'hamza' ? 'text-gold' : 'text-pink-400'}>
                  {myVote}
                </span>
              ) : (
                <span className="text-gray-500">Voting...</span>
              )}
            </div>
          </div>

          <div className="h-8 w-px bg-white/10" />

          <div className="text-center space-y-1">
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">
              {currentUser === 'hamza' ? 'ANNE' : 'HAMZA'}
            </p>
            <div className="text-sm font-semibold capitalize">
              {partnerOnline ? (
                partnerVote ? (
                  <span className={partnerVote === 'hamza' ? 'text-gold' : 'text-pink-400'}>
                    {partnerVote}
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

        {myVote && partnerVote && (
          <div className="text-sm font-sans font-medium text-center">
            {myVote === partnerVote ? (
              <span className="text-green-400 flex items-center justify-center gap-1 animate-bounce">
                💖 Unanimous Vote! You both agree it is {myVote.toUpperCase()}!
              </span>
            ) : (
              <span className="text-amber-400">
                Differences in opinion! Debate it on your next voice call! 😉
              </span>
            )}
          </div>
        )}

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
            Next Statement
          </button>
        </div>
      </div>
    </div>
  );
}

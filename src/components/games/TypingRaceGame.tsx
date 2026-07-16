import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, Zap, Trophy } from 'lucide-react';
import { UserType } from '../../types';

interface TypingRaceGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const QUOTES = [
  "Distance is not for the fearful, it is for the bold. It's for those who are willing to spend a lot of time alone in exchange for a little time with the one they love.",
  "In true love, the smallest distance is too great, and the greatest distance can be bridged.",
  "Our hours together are like precious drops of dew, shining brightly in the quiet spaces of our separate worlds, reminding us of the beautiful reunion that awaits.",
  "I don't cry because we've been separated by distance, and for a matter of years. I cry because you are always right next to my heart, breathing the same hope."
];

export default function TypingRaceGame({ currentUser, ws, partnerOnline, onExit }: TypingRaceGameProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Sync positions
  const [myProgress, setMyProgress] = useState(0); // 0 to 100
  const [partnerProgress, setPartnerProgress] = useState(0); // 0 to 100
  const [partnerWPM, setPartnerWPM] = useState(0);
  const [partnerFinished, setPartnerFinished] = useState(false);

  const activeQuote = QUOTES[quoteIdx];

  // Sync over WS
  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'typingrace' && data.state) {
          setQuoteIdx(data.state.quoteIdx);
          const progMap = data.state.progress || {};
          const wpmMap = data.state.wpms || {};
          const finishedMap = data.state.finished || {};

          const partnerName = currentUser === 'hamza' ? 'anne' : 'hamza';
          setPartnerProgress(progMap[partnerName] || 0);
          setPartnerWPM(wpmMap[partnerName] || 0);
          setPartnerFinished(finishedMap[partnerName] || false);

          setMyProgress(progMap[currentUser] || 0);
          setWpm(wpmMap[currentUser] || 0);
          setCompleted(finishedMap[currentUser] || false);
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'typingrace' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws, currentUser]);

  const sendProgress = (prog: number, currentWpm: number, isFinished: boolean) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      const progMap = {
        [currentUser]: prog,
        [currentUser === 'hamza' ? 'anne' : 'hamza']: partnerProgress,
      };
      const wpmMap = {
        [currentUser]: currentWpm,
        [currentUser === 'hamza' ? 'anne' : 'hamza']: partnerWPM,
      };
      const finishedMap = {
        [currentUser]: isFinished,
        [currentUser === 'hamza' ? 'anne' : 'hamza']: partnerFinished,
      };
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'typingrace',
        state: { quoteIdx, progress: progMap, wpms: wpmMap, finished: finishedMap }
      }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (completed) return;

    const val = e.target.value;
    if (!startTime) {
      setStartTime(Date.now());
    }

    setTypedText(val);

    // Calculate accuracy & length
    let matchedChars = 0;
    for (let i = 0; i < val.length; i++) {
      if (val[i] === activeQuote[i]) {
        matchedChars++;
      } else {
        break; // Stop matching on first typo to encourage accuracy
      }
    }

    const calculatedProgress = Math.round((matchedChars / activeQuote.length) * 100);
    setMyProgress(calculatedProgress);

    // Calculate WPM
    let currentWpm = 0;
    if (startTime && val.length > 0) {
      const minutes = (Date.now() - startTime) / 60000;
      const words = val.trim().split(/\s+/).length;
      currentWpm = Math.round(words / (minutes || 0.01));
      setWpm(currentWpm);
    }

    const isFinished = val === activeQuote;
    if (isFinished) {
      setCompleted(true);
    }

    sendProgress(calculatedProgress, currentWpm, isFinished);
  };

  const resetRace = () => {
    const nextIdx = (quoteIdx + 1) % QUOTES.length;
    setQuoteIdx(nextIdx);
    setTypedText('');
    setStartTime(null);
    setWpm(0);
    setCompleted(false);
    setMyProgress(0);
    setPartnerProgress(0);
    setPartnerWPM(0);
    setPartnerFinished(false);

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'typingrace',
        state: { quoteIdx: nextIdx, progress: {}, wpms: {}, finished: {} }
      }));
    }
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div>
          <h3 className="font-display font-bold text-2xl text-gold">Typing Race</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {partnerOnline ? '🟢 Race your partner live!' : '💻 Solo Practice'}
          </p>
        </div>
      </div>

      {/* Progress Bars (Hamza vs Anne) */}
      <div className="space-y-4 bg-white/5 border border-white/10 p-5 rounded-2xl max-w-sm mx-auto text-left">
        {/* Me */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[10px] font-mono">
            <span className="text-gold uppercase font-bold">{currentUser.toUpperCase()} (YOU)</span>
            <span className="text-gray-400">{wpm} WPM | {myProgress}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-gold to-gold-light transition-all duration-300"
              style={{ width: `${myProgress}%` }}
            />
          </div>
        </div>

        {/* Partner */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[10px] font-mono">
            <span className="text-pink-400 uppercase font-bold">
              {currentUser === 'hamza' ? 'ANNE' : 'HAMZA'}
            </span>
            <span className="text-gray-400">
              {partnerOnline ? `${partnerWPM} WPM | ${partnerProgress}%` : 'Offline'}
            </span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-pink-soft transition-all duration-300"
              style={{ width: `${partnerOnline ? partnerProgress : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quote Display Panel */}
      <div className="rounded-3xl border border-white/10 p-6 bg-black/40 text-left relative max-w-sm mx-auto">
        <p className="text-xs font-mono text-gray-500 mb-2">PASSAGE TO TYPE:</p>
        <p className="text-sm font-sans leading-relaxed text-gray-300 select-none">
          {activeQuote.split('').map((char, idx) => {
            let color = 'text-gray-400';
            if (idx < typedText.length) {
              color = typedText[idx] === char ? 'text-gold font-semibold' : 'text-rose-500 bg-rose-500/10';
            }
            return <span key={idx} className={color}>{char}</span>;
          })}
        </p>
      </div>

      {/* Typing Textarea */}
      <div className="max-w-sm mx-auto space-y-3">
        <textarea
          value={typedText}
          onChange={handleInputChange}
          disabled={completed}
          placeholder="Start typing the passage above to begin the race..."
          className="w-full h-24 bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs focus:outline-none focus:border-gold/50 resize-none font-sans"
        />

        {completed && (
          <div className="p-3 bg-gold/10 border border-gold/20 rounded-xl text-xs font-mono text-gold flex items-center justify-center gap-1.5 animate-bounce">
            <Trophy className="w-4 h-4" /> Perfect Accuracy! You finished with {wpm} WPM!
          </div>
        )}

        {partnerFinished && !completed && (
          <div className="text-xs text-rose-400 font-mono">
            🏁 Partner has already finished! Keep going, you can do it!
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <button
          onClick={resetRace}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-gray-300 font-semibold cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Quote / Play Again
        </button>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { UserType } from '../../types';

interface SpinWheelGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const FORFEITS = [
  'Sing a 10-second love song 🎤',
  'Send a silly, goofy face selfie 📸',
  'Text me a romantic promise 💍',
  'Say "I love you" in 3 different accents 🗣️',
  'Get a free virtual massage coupon 💆‍♂️',
  'Drink a full glass of water right now 🥛',
  'Wink beautifully in a funny photo 😉',
  'Recite a quick, cute tongue twister 👅'
];

export default function SpinWheelGame({ currentUser, ws, partnerOnline, onExit }: SpinWheelGameProps) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<string | null>(null);

  // Sync spin over WS
  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'spinwheel' && data.state) {
          const { isSpinning, finalRotation, wonResult } = data.state;
          if (isSpinning) {
            setSpinning(true);
            setResult(null);
            setRotation(finalRotation);
            setTimeout(() => {
              setResult(wonResult);
              setSpinning(false);
            }, 3000);
          } else {
            setRotation(finalRotation);
            setResult(wonResult);
            setSpinning(false);
          }
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'spinwheel' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws]);

  const handleSpin = () => {
    if (spinning) return;

    // Pick random index and calculate degree rotation
    const wonIdx = Math.floor(Math.random() * FORFEITS.length);
    const itemDegree = 360 / FORFEITS.length;
    const additionalRotation = 360 * 5 + (360 - wonIdx * itemDegree); // Spin 5 times then land on index

    setSpinning(true);
    setResult(null);
    setRotation(additionalRotation);

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'spinwheel',
        state: { isSpinning: true, finalRotation: additionalRotation, wonResult: FORFEITS[wonIdx] }
      }));
    }

    setTimeout(() => {
      const winner = FORFEITS[wonIdx];
      setResult(winner);
      setSpinning(false);

      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          type: 'update_state',
          gameId: 'spinwheel',
          state: { isSpinning: false, finalRotation: additionalRotation, wonResult: winner }
        }));
      }
    }, 3000);
  };

  return (
    <div className="space-y-6 text-center">
      <div>
        <h3 className="font-display font-bold text-2xl text-gold">Forfeit Spin Wheel</h3>
        <p className="text-xs text-gray-400 mt-1">Spin the cosmic wheel of playful couple forfeits and romantic rewards!</p>
      </div>

      {/* Graphical Spinning Roulette wheel using CSS/SVG */}
      <div className="relative w-56 h-56 mx-auto flex items-center justify-center">
        {/* Outer Pointer */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[16px] border-t-rose-500 filter drop-shadow-md z-20" />

        <motion.div
          animate={{ rotate: rotation }}
          transition={spinning ? { duration: 3, ease: [0.25, 0.1, 0.25, 1] } : { duration: 0 }}
          className="w-full h-full rounded-full border-4 border-gold/40 relative overflow-hidden shadow-2xl bg-gradient-to-tr from-dark-bg via-[#1b1910] to-[#252212]"
        >
          {/* Wheel Segments */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
            {FORFEITS.map((_, idx) => {
              const angle = 360 / FORFEITS.length;
              const startAngle = idx * angle - 90; // Align starting top
              const endAngle = (idx + 1) * angle - 90;

              const x1 = 50 + 50 * Math.cos((startAngle * Math.PI) / 180);
              const y1 = 50 + 50 * Math.sin((startAngle * Math.PI) / 180);
              const x2 = 50 + 50 * Math.cos((endAngle * Math.PI) / 180);
              const y2 = 50 + 50 * Math.sin((endAngle * Math.PI) / 180);

              const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;
              const colors = ['#201c13', '#332918', '#14120a', '#292215', '#1e1c14', '#2d2516', '#0a0905', '#241e12'];

              return (
                <g key={idx}>
                  <path d={pathData} fill={colors[idx % colors.length]} stroke="rgba(226,185,107,0.15)" strokeWidth="0.5" />
                  {/* segment numbers/indicators */}
                  <text
                    x="50"
                    y="18"
                    transform={`rotate(${idx * angle + angle / 2} 50 50)`}
                    fill="#E2B96B"
                    fontSize="4"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Golden Center Pin */}
          <div className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-gold border border-gold-light shadow-lg flex items-center justify-center text-dark-bg font-bold text-xs z-10">
            ✨
          </div>
        </motion.div>
      </div>

      {/* Forfeits legend list */}
      <div className="grid grid-cols-2 gap-2 text-left max-w-sm mx-auto bg-white/5 p-4 rounded-2xl border border-white/10">
        {FORFEITS.map((f, i) => (
          <div key={i} className="text-[10px] font-sans text-gray-400 flex items-center gap-1.5 leading-relaxed">
            <span className="w-4 h-4 rounded-full bg-gold/10 text-gold flex items-center justify-center text-[8px] font-mono font-bold">
              {i + 1}
            </span>
            <span className="truncate">{f}</span>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gold/10 p-5 rounded-3xl border border-gold/20 max-w-sm mx-auto"
          >
            <span className="text-[9px] font-mono uppercase bg-gold/15 text-gold px-2.5 py-1 rounded-full border border-gold/15 tracking-widest block w-max mx-auto mb-2">
              FORFEIT RESULT
            </span>
            <p className="font-semibold text-white leading-relaxed text-sm">
              "{result}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-center pt-2">
        <button
          onClick={handleSpin}
          disabled={spinning}
          className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold font-mono uppercase tracking-wider text-xs hover:shadow-xl hover:shadow-gold/15 cursor-pointer disabled:opacity-50"
        >
          {spinning ? 'Spinning Segments...' : 'Spin Golden Wheel'}
        </button>
      </div>
    </div>
  );
}

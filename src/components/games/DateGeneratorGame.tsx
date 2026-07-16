import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, RefreshCw } from 'lucide-react';
import { UserType } from '../../types';

interface DateGeneratorGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const REEL_LOCATIONS = [
  'Blanket Fort Cinema 🍿',
  'Boracay White Sand Beach 🏝️',
  'Obudu Mountain Resort Resort 🏔️',
  'Cozy Virtual Coffeehouse ☕',
  'Rainy Parisian Sidewalk Cafe 🥐',
  'Ghibli-Themed Picnic Meadow 🌸'
];

const REEL_ACTIVITIES = [
  'Joint Watercolor Canvas Painting 🎨',
  'DIY Homemade Pizza Battle 🍕',
  'Handwriting Deep Love Poetry 📝',
  'Spotify Listening & Stargazing 🌌',
  'Late-Night Karaoke Duel 🎤',
  'Sharing Childhood Photo Album Archives 📸'
];

const REEL_DINING = [
  'Spicy Jollof Rice with Roasted Plantain 🍗',
  'Iced Matcha Oat Latte & Sweet Waffles 🧇',
  'Classic Sourdough Pastries & Warm Cocoa ☕',
  'Woodfired Neapolitan Pizza & Fruity Chapman 🍹',
  'Sizzling Suya BBQ & Cold Lemonade 🍋',
  'Rich Chocolates & Fine Wine 🍷'
];

export default function DateGeneratorGame({ currentUser, ws, partnerOnline, onExit }: DateGeneratorGameProps) {
  const [generating, setGenerating] = useState(false);
  const [itinerary, setItinerary] = useState<{ loc: string; act: string; din: string } | null>(null);

  // Sync state over WS
  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'dategenerator' && data.state) {
          const { isGenerating, wonItinerary } = data.state;
          if (isGenerating) {
            setGenerating(true);
            setItinerary(null);
            setTimeout(() => {
              setItinerary(wonItinerary);
              setGenerating(false);
            }, 2500);
          } else {
            setItinerary(wonItinerary);
            setGenerating(false);
          }
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'dategenerator' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws]);

  const handleGenerate = () => {
    if (generating) return;

    const loc = REEL_LOCATIONS[Math.floor(Math.random() * REEL_LOCATIONS.length)];
    const act = REEL_ACTIVITIES[Math.floor(Math.random() * REEL_ACTIVITIES.length)];
    const din = REEL_DINING[Math.floor(Math.random() * REEL_DINING.length)];
    const wonItinerary = { loc, act, din };

    setGenerating(true);
    setItinerary(null);

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'dategenerator',
        state: { isGenerating: true, wonItinerary }
      }));
    }

    setTimeout(() => {
      setItinerary(wonItinerary);
      setGenerating(false);

      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          type: 'update_state',
          gameId: 'dategenerator',
          state: { isGenerating: false, wonItinerary }
        }));
      }
    }, 2500);
  };

  return (
    <div className="space-y-6 text-center">
      <div>
        <h3 className="font-display font-bold text-2xl text-gold">Adventure Date Generator</h3>
        <p className="text-xs text-gray-400 mt-1">Generate a highly detailed, beautifully tailored date plan combining locations, activities, and dining!</p>
      </div>

      {/* Graphical Slot Machine Reels Container */}
      <div className="bg-white/5 border border-white/10 p-6 rounded-[32px] max-w-sm mx-auto shadow-2xl relative overflow-hidden bg-gradient-to-tr from-dark-bg via-[#1b1710] to-[#262013]">
        <div className="grid grid-cols-3 gap-2 border-y border-white/10 py-6 my-4 bg-black/40 rounded-2xl relative">
          {/* Reel 1: Location */}
          <div className="text-center space-y-1 h-14 flex flex-col justify-center overflow-hidden border-r border-white/5">
            <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block">Location</span>
            <div className="text-[10px] font-semibold text-white truncate px-1">
              {generating ? (
                <motion.span animate={{ y: [0, -20, 20, 0] }} transition={{ repeat: Infinity, duration: 0.5 }} className="block">🎲 Rolling...</motion.span>
              ) : itinerary ? (
                itinerary.loc
              ) : (
                '??'
              )}
            </div>
          </div>

          {/* Reel 2: Activity */}
          <div className="text-center space-y-1 h-14 flex flex-col justify-center overflow-hidden border-r border-white/5">
            <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block">Activity</span>
            <div className="text-[10px] font-semibold text-white truncate px-1">
              {generating ? (
                <motion.span animate={{ y: [0, -20, 20, 0] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.15 }} className="block">🎲 Rolling...</motion.span>
              ) : itinerary ? (
                itinerary.act
              ) : (
                '??'
              )}
            </div>
          </div>

          {/* Reel 3: Dining */}
          <div className="text-center space-y-1 h-14 flex flex-col justify-center overflow-hidden">
            <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block">Dining</span>
            <div className="text-[10px] font-semibold text-white truncate px-1">
              {generating ? (
                <motion.span animate={{ y: [0, -20, 20, 0] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.3 }} className="block">🎲 Rolling...</motion.span>
              ) : itinerary ? (
                itinerary.din
              ) : (
                '??'
              )}
            </div>
          </div>

          {/* Decorative Slot Lines */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 border-t-2 border-gold/15 pointer-events-none" />
        </div>
      </div>

      <AnimatePresence>
        {itinerary && !generating && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gold/10 p-6 rounded-3xl border border-gold/25 max-w-sm mx-auto text-left space-y-3"
          >
            <span className="text-[9px] font-mono uppercase bg-gold/15 text-gold px-2.5 py-1 rounded-full border border-gold/15 tracking-widest w-fit block">
              ⭐ CUSTOM ITINERARY GENERATED
            </span>
            <div className="space-y-2 text-xs">
              <p className="text-gray-300">
                <strong className="text-white">Adventure Spot:</strong> {itinerary.loc}
              </p>
              <p className="text-gray-300">
                <strong className="text-white">Shared Task:</strong> {itinerary.act}
              </p>
              <p className="text-gray-300">
                <strong className="text-white">Dining Plan:</strong> {itinerary.din}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-center pt-2">
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold font-mono uppercase tracking-wider text-xs hover:shadow-xl hover:shadow-gold/15 cursor-pointer disabled:opacity-50"
        >
          <Compass className="w-4 h-4" />
          {generating ? 'Formulating Adventure...' : 'Generate New Adventure Date'}
        </button>
      </div>
    </div>
  );
}

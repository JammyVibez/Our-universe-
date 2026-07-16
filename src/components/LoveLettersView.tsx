import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Calendar, Feather, Plus, X, Heart, Sparkles, AlertCircle } from 'lucide-react';
import { LoveLetter, UserType } from '../types';

interface LoveLettersViewProps {
  currentUser: UserType;
}

export default function LoveLettersView({ currentUser }: LoveLettersViewProps) {
  const [letters, setLetters] = useState<LoveLetter[]>([]);
  const [activeLetter, setActiveLetter] = useState<LoveLetter | null>(null);
  const [showComposeForm, setShowComposeForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newType, setNewType] = useState<'future' | 'anniversary' | 'birthday' | 'favorite'>('future');
  const [newDeliveryDate, setNewDeliveryDate] = useState('');

  // Preloaded beautiful sample letters
  useEffect(() => {
    const saved = localStorage.getItem('our_universe_letters_v1');
    if (saved) {
      setLetters(JSON.parse(saved));
    } else {
      const initial: LoveLetter[] = [
        {
          id: '1',
          title: 'Our One Year Promise Letter 🌹',
          content: `My dearest Anne,

If you are reading this, it means our digital universe is officially one year old. 

Looking back at the thousands of texts, video calls, shared playlist tracks, and the warmth of your airport hugs, I am filled with an overwhelming sense of gratitude. 

Distance has never stood a chance against our frequency. You are my morning coffee, my evening sunset, and every shooting star I make wishes on. 

I promise to hold your hand through every continent, timezone, and chapter. This is just our beginning.

Forever and always,
Hamza`,
          type: 'anniversary',
          date: '2025-04-26',
          isOpened: false,
        },
        {
          id: '2',
          title: 'To open on a rainy Sunday morning ☕',
          content: `Hello my sunshine,

I know it might be raining outside your window in Manila right now, and the skies look a little gray. 

So I am sending you this tiny envelope filled with cozy fireplace embers and a giant warm blanket. Close your eyes, drink your matcha latte, and know that my arms are completely wrapped around you.

You are never alone. I am right there in the sound of the rain tapping on your window.

Smile for me, my love!
Hamza`,
          type: 'future',
          date: '2026-07-16',
          isOpened: true,
        },
        {
          id: '3',
          title: 'A Little Note for Your Hard Days 🧸',
          content: `My precious Anne,

Whenever the workload feels too heavy, or the days are too long, I want you to open this note.

You are the strongest, most brilliant, and resilient soul I have ever known. Do not let temporary storm clouds hide your glowing light.

Take a deep breath. Drink some cool water. Close your laptop for 10 minutes.

I am cheering for you from across the ocean, always and forever.

With all my devotion,
Hamza`,
          type: 'favorite',
          date: '2025-09-10',
          isOpened: true,
        },
      ];
      setLetters(initial);
      localStorage.setItem('our_universe_letters_v1', JSON.stringify(initial));
    }
  }, []);

  const saveLetters = (updated: LoveLetter[]) => {
    setLetters(updated);
    localStorage.setItem('our_universe_letters_v1', JSON.stringify(updated));
  };

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newLetter: LoveLetter = {
      id: Date.now().toString(),
      title: newTitle,
      content: newContent,
      type: newType,
      date: new Date().toISOString().split('T')[0],
      isOpened: false,
      deliveryDate: newType === 'future' ? newDeliveryDate : undefined,
    };

    const updated = [newLetter, ...letters];
    saveLetters(updated);

    setNewTitle('');
    setNewContent('');
    setNewType('future');
    setNewDeliveryDate('');
    setShowComposeForm(false);
  };

  const openLetter = (letter: LoveLetter) => {
    // If it's a future letter and has a delivery date, verify if locked
    if (letter.deliveryDate && new Date(letter.deliveryDate) > new Date()) {
      alert(`🔒 Locked until delivery date: ${letter.deliveryDate}. Anticipation makes the heart grow fonder!`);
      return;
    }

    const updated = letters.map((l) => {
      if (l.id === letter.id) return { ...l, isOpened: true };
      return l;
    });
    saveLetters(updated);
    setActiveLetter({ ...letter, isOpened: true });
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header section */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-display font-bold text-3xl text-white">Love Letters</h2>
          <p className="text-gray-400 text-sm">Wax-sealed envelopes waiting to unlock romantic secrets.</p>
        </div>

        <button
          onClick={() => setShowComposeForm(!showComposeForm)}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-gold to-gold-light text-dark-bg text-xs font-mono uppercase font-bold tracking-wider hover:shadow-lg hover:shadow-gold/15 transition-all cursor-pointer"
        >
          <Feather className="w-4 h-4" />
          Write Letter
        </button>
      </div>

      {/* Compose letter drawer */}
      {showComposeForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 md:p-8 rounded-[28px] border border-white/10 max-w-xl mx-auto space-y-4"
        >
          <h3 className="font-display font-bold text-xl text-gold">Pen a Sealed Note</h3>
          <form onSubmit={handleCompose} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">Letter Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Happy Birthday, My Star! 🎂"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">Sealing Category</label>
                <select
                  value={newType}
                  onChange={(e: any) => setNewType(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                >
                  <option value="future">Time Capsule (Future Delivery)</option>
                  <option value="anniversary">Anniversary Note</option>
                  <option value="birthday">Birthday Whispers</option>
                  <option value="favorite">Eternal Favorite</option>
                </select>
              </div>
            </div>

            {newType === 'future' && (
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">Unlock Delivery Date</label>
                <input
                  type="date"
                  required
                  value={newDeliveryDate}
                  onChange={(e) => setNewDeliveryDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">The Letter Body</label>
              <textarea
                required
                rows={5}
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="My dearest Anne, ..."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-xs text-white focus:outline-none resize-none font-serif leading-relaxed"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 py-3 bg-gold hover:bg-gold-light text-dark-bg font-bold rounded-xl transition-all text-xs font-mono uppercase tracking-wider cursor-pointer"
              >
                Pour My Heart Out
              </button>
              <button
                type="button"
                onClick={() => setShowComposeForm(false)}
                className="px-5 py-3 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl transition-all text-xs font-mono uppercase cursor-pointer border border-white/5"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Grid of wax sealed letters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {letters.map((l) => {
          const isLocked = l.deliveryDate && new Date(l.deliveryDate) > new Date();
          return (
            <motion.div
              key={l.id}
              whileHover={{ scale: 1.03 }}
              onClick={() => openLetter(l)}
              className="relative aspect-[4/3] bg-[#0c0c0e] rounded-[24px] border border-white/10 flex flex-col items-center justify-between p-6 shadow-2xl cursor-pointer hover:border-gold/30 group overflow-hidden"
            >
              {/* Envelope back triangles representation in CSS */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/2 to-transparent pointer-events-none" />
              
              {/* Header delivery badge */}
              <div className="text-[9px] font-mono uppercase text-gray-500 tracking-wider flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {isLocked ? `Capsule: Locked until ${l.deliveryDate}` : `Sent: ${l.date}`}
              </div>

              {/* Title */}
              <h3 className="font-serif italic text-lg text-white group-hover:text-gold transition-colors text-center px-4 line-clamp-2">
                {l.title}
              </h3>

              {/* Wax Seal Graphic Element */}
              <div className="relative w-16 h-16 flex items-center justify-center">
                {isLocked ? (
                  /* Locked state padlock seal */
                  <div className="w-14 h-14 rounded-full bg-red-950/80 border border-red-500/30 flex items-center justify-center shadow-lg animate-pulse">
                    <AlertCircle className="w-6 h-6 text-red-500" />
                  </div>
                ) : (
                  /* Romantic custom wax seal */
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 duration-500 border border-amber-600/30 ${
                      l.isOpened
                        ? 'bg-gradient-to-tr from-amber-800 to-amber-600 border-dashed opacity-75'
                        : 'bg-gradient-to-tr from-amber-700 via-amber-600 to-amber-500 animate-pulse'
                    }`}
                  >
                    <Heart className={`w-6 h-6 ${l.isOpened ? 'text-amber-950 fill-current' : 'text-amber-100 fill-current'}`} />
                  </div>
                )}
                
                {/* Stamp label */}
                <span className="absolute -bottom-2 text-[8px] font-mono text-gray-500 uppercase tracking-widest">
                  {l.isOpened ? 'Sealed' : 'Click Seal'}
                </span>
              </div>

              {/* Category Footer badge */}
              <div className="text-[9px] font-mono text-gold uppercase tracking-widest bg-gold/5 px-2.5 py-1 rounded-full border border-gold/15">
                {l.type}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Cinematic 3D Letter Opening Modal */}
      <AnimatePresence>
        {activeLetter && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="w-full max-w-2xl bg-[#faf6ee] text-[#1a1105] rounded-[32px] p-8 md:p-12 shadow-[0_20px_50px_rgba(212,175,55,0.15)] relative max-h-[85vh] overflow-y-auto"
            >
              {/* Close Button overlay */}
              <button
                onClick={() => setActiveLetter(null)}
                className="absolute top-6 right-6 text-amber-900/60 hover:text-amber-950 bg-amber-900/5 hover:bg-amber-900/10 p-2.5 rounded-xl transition-all cursor-pointer border border-amber-950/10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Letter Heading stamp */}
              <div className="flex justify-between items-center border-b border-amber-900/10 pb-6 mb-8 text-xs font-mono text-amber-900/70">
                <span className="flex items-center gap-1">
                  <Feather className="w-4 h-4" />
                  Our Universe Chronicle
                </span>
                <span>Sealed: {activeLetter.date}</span>
              </div>

              {/* Main content body (Pristine typography matching vintage paper) */}
              <div className="font-serif italic text-md md:text-lg leading-relaxed text-amber-950 whitespace-pre-line space-y-6 max-w-prose mx-auto">
                {activeLetter.content}
              </div>

              {/* Envelope background paper bottom seal decorative accent */}
              <div className="flex justify-center mt-12 pt-6 border-t border-amber-900/10">
                <div className="w-10 h-10 rounded-full bg-amber-700/10 flex items-center justify-center text-amber-800">
                  <Heart className="w-4 h-4 fill-current" />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

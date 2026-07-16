import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Plus, Tag, Calendar, Heart, Award, Sparkles, Trash2 } from 'lucide-react';
import { BucketListItem, UserType } from '../types';

interface BucketListViewProps {
  currentUser: UserType;
}

export default function BucketListView({ currentUser }: BucketListViewProps) {
  const [items, setItems] = useState<BucketListItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemCat, setNewItemCat] = useState<'Travel' | 'Food' | 'Dream House' | 'Goals' | 'Dates' | 'Life Goals'>('Travel');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Initial rich items list
  useEffect(() => {
    const saved = localStorage.getItem('our_universe_bucketlist_v1');
    if (saved) {
      setItems(JSON.parse(saved));
    } else {
      const initial: BucketListItem[] = [
        {
          id: '1',
          title: 'Walk hand-in-hand under Kyoto Cherry Blossoms 🌸',
          category: 'Travel',
          completed: false,
          addedBy: 'anne',
        },
        {
          id: '2',
          title: 'DIY Pizza baking competition in our future kitchen 🍕',
          category: 'Food',
          completed: true,
          completedAt: '2025-06-12',
          addedBy: 'hamza',
        },
        {
          id: '3',
          title: 'Build a customized glass greenhouse for rare orchids 🏡',
          category: 'Dream House',
          completed: false,
          addedBy: 'anne',
        },
        {
          id: '4',
          title: 'Reach 1,000 consecutive days of talking on FaceTime 📞',
          category: 'Goals',
          completed: false,
          addedBy: 'hamza',
        },
        {
          id: '5',
          title: 'Rent a cozy A-Frame cabin in snowy Switzerland 🏔️',
          category: 'Travel',
          completed: false,
          addedBy: 'hamza',
        },
      ];
      setItems(initial);
      localStorage.setItem('our_universe_bucketlist_v1', JSON.stringify(initial));
    }
  }, []);

  const saveItems = (updated: BucketListItem[]) => {
    setItems(updated);
    localStorage.setItem('our_universe_bucketlist_v1', JSON.stringify(updated));
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemTitle.trim()) return;

    const newItem: BucketListItem = {
      id: Date.now().toString(),
      title: newItemTitle,
      category: newItemCat,
      completed: false,
      addedBy: currentUser,
    };

    const updated = [newItem, ...items];
    saveItems(updated);
    setNewItemTitle('');
    setShowAddForm(false);
  };

  const toggleComplete = (id: string) => {
    const updated = items.map((i) => {
      if (i.id === id) {
        const nextCompleted = !i.completed;
        if (nextCompleted) {
          // Trigger golden confetti celebration splash!
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 3000);
        }
        return {
          ...i,
          completed: nextCompleted,
          completedAt: nextCompleted ? new Date().toISOString().split('T')[0] : undefined,
        };
      }
      return i;
    });
    saveItems(updated);
  };

  const deleteItem = (id: string) => {
    const updated = items.filter((i) => i.id !== id);
    saveItems(updated);
  };

  const categories: string[] = ['All', 'Travel', 'Food', 'Dream House', 'Goals', 'Dates', 'Life Goals'];

  const filteredItems = items.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  const completedCount = items.filter((i) => i.completed).length;

  return (
    <div className="space-y-8 pb-16 relative">
      {/* Celebration floating hearts overlay */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center bg-black/10 backdrop-blur-xs"
          >
            <div className="text-center space-y-4">
              <motion.div
                initial={{ scale: 0.5, rotate: -20 }}
                animate={{ scale: 1.2, rotate: 0 }}
                transition={{ type: 'spring' }}
                className="w-24 h-24 bg-gradient-to-tr from-gold to-gold-light rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-gold/30"
              >
                <Award className="w-12 h-12 text-dark-bg" />
              </motion.div>
              <h2 className="font-display font-extrabold text-4xl text-white tracking-tight drop-shadow-md">
                Milestone Completed! 🎉
              </h2>
              <p className="text-gold font-mono text-sm uppercase tracking-widest">
                One dream closer to our infinity!
              </p>
            </div>
            {/* Generate random sparkles across the viewport */}
            <div className="absolute inset-0">
              {Array(20).fill(0).map((_, i) => (
                <div
                  key={i}
                  className="absolute text-2xl animate-ping"
                  style={{
                    left: `${Math.random() * 90}%`,
                    top: `${Math.random() * 90}%`,
                    animationDelay: `${Math.random() * 1.5}s`,
                  }}
                >
                  ✨
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top statistics overview panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total stats summary card */}
        <div className="glass-card glow-border p-6 rounded-[28px] md:col-span-2 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <h3 className="font-display font-bold text-2xl text-white">Our Shared Bucket List</h3>
            <p className="text-gray-400 text-sm">
              Dreams we've locked into the stars. Let's make every single one a physical reality.
            </p>
          </div>

          <div className="flex gap-4 items-center flex-shrink-0 bg-white/5 px-6 py-4 rounded-2xl border border-white/10">
            <Award className="w-8 h-8 text-gold" />
            <div>
              <p className="text-xs text-gray-400 font-mono">DREAMS REALIZED</p>
              <p className="text-2xl font-bold text-white">
                {completedCount} <span className="text-gray-500 text-sm">/ {items.length}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Action Button: add card */}
        <div
          onClick={() => setShowAddForm(!showAddForm)}
          className="glass-card glow-border rounded-[28px] p-6 flex flex-col justify-center items-center text-center cursor-pointer border border-dashed border-gold/20 hover:border-gold/50 transition-all gap-2"
        >
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
            <Plus className="w-5 h-5" />
          </div>
          <p className="font-display font-semibold text-sm text-white">Carve a New Dream</p>
          <p className="text-[10px] text-gray-500 font-mono">Seal it into our future</p>
        </div>
      </div>

      {/* Add form drawer overlay */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 md:p-8 rounded-[28px] border border-white/10 max-w-xl mx-auto space-y-4"
        >
          <h3 className="font-display font-bold text-xl text-gold">Commit a Future Dream</h3>
          <form onSubmit={handleAddItem} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">Dream / Quest</label>
                <input
                  type="text"
                  required
                  value={newItemTitle}
                  onChange={(e) => setNewItemTitle(e.target.value)}
                  placeholder="e.g., Learn to speak conversational French together 🥖"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">Category</label>
                <select
                  value={newItemCat}
                  onChange={(e: any) => setNewItemCat(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                >
                  <option value="Travel">Travel</option>
                  <option value="Food">Food</option>
                  <option value="Dream House">Dream House</option>
                  <option value="Goals">Goals</option>
                  <option value="Dates">Dates</option>
                  <option value="Life Goals">Life Goals</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 py-3 bg-gold hover:bg-gold-light text-dark-bg font-bold rounded-xl transition-all text-xs font-mono uppercase tracking-wider cursor-pointer"
              >
                Inscribe Dream
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-5 py-3 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl transition-all text-xs font-mono uppercase cursor-pointer border border-white/5"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Category scrollable filter tab list */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-gold text-dark-bg border-transparent shadow-md'
                : 'bg-white/5 hover:bg-white/10 text-gray-400 border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items list */}
      <div className="space-y-4">
        {filteredItems.length === 0 ? (
          <p className="text-xs text-gray-500 italic text-center py-8">No dreams found in this category. Write one above!</p>
        ) : (
          filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              className={`glass-card rounded-2xl p-5 border flex items-center justify-between gap-4 hover:border-gold/20 transition-colors ${
                item.completed ? 'bg-white/2 border-white/5 opacity-70' : 'border-white/10'
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                {/* Custom checkmark indicator */}
                <button
                  onClick={() => toggleComplete(item.id)}
                  className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                    item.completed
                      ? 'bg-gold border-transparent text-dark-bg'
                      : 'border-white/20 hover:border-gold/50 text-transparent hover:text-gold/50'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3px]" />
                </button>

                <div className="space-y-1">
                  <p className={`text-sm font-medium ${item.completed ? 'line-through text-gray-500' : 'text-white'}`}>
                    {item.title}
                  </p>
                  
                  <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {item.category}
                    </span>
                    <span>•</span>
                    <span className="capitalize">Proposed by {item.addedBy}</span>
                    {item.completed && item.completedAt && (
                      <>
                        <span>•</span>
                        <span className="text-gold flex items-center gap-1 font-semibold">
                          <Calendar className="w-3 h-3" />
                          Achieved: {item.completedAt}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Trash/delete action */}
              <button
                onClick={() => deleteItem(item.id)}
                className="p-2 text-gray-600 hover:text-red-400 rounded-xl transition-colors cursor-pointer"
                title="Remove Dream"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Heart, Calendar, Plus, Tag, Music, Sparkles, Trash2 } from 'lucide-react';
import { TimelineEvent, UserType } from '../types';

export default function TimelineView() {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPhoto, setNewPhoto] = useState('');
  const [newMood, setNewMood] = useState('Happy 😊');
  const [newMusic, setNewMusic] = useState('');

  // Initial couple milestones
  useEffect(() => {
    const saved = localStorage.getItem('our_universe_timeline_v1');
    if (saved) {
      setEvents(JSON.parse(saved));
    } else {
      const initial: TimelineEvent[] = [
        {
          id: '1',
          title: 'The First Spark: We Met ✨',
          date: '2024-04-26',
          description: 'The exact day our stars crossed. Hamza and Anne started speaking and realised that they had matching hearts. Time slowed down.',
          photoUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500&auto=format&fit=crop&q=80',
          mood: 'Excited ✨',
          music: 'Yellow - Coldplay',
        },
        {
          id: '2',
          title: 'First All-Night Video Call 🌙',
          date: '2024-05-18',
          description: 'We started calling at 10 PM and didn’t hang up until the birds started chirping. 8 hours felt like 8 minutes.',
          photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
          mood: 'Cozy ☕',
          music: 'Stay - Justin Bieber & The Kid LAROI',
        },
        {
          id: '3',
          title: 'Official Promise: Yes, I am Yours 💍',
          date: '2024-08-12',
          description: 'We officially sealed our promise of exclusive devotion. Distance might divide our coordinates, but never our lives.',
          photoUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=500&auto=format&fit=crop&q=80',
          mood: 'Devoted ❤️',
          music: 'Say You Won’t Let Go - James Arthur',
        },
        {
          id: '4',
          title: 'The First Physical Embrace: Airport Hug! ✈️',
          date: '2025-05-15',
          description: 'At Heathrow Airport Arrivals Terminal. Anne ran into Hamza’s arms. The world completely melted away; nothing else existed but our embrace.',
          photoUrl: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=500&auto=format&fit=crop&q=80',
          mood: 'In Love 😍',
          music: 'Lover - Taylor Swift',
        },
      ];
      setEvents(initial);
      localStorage.setItem('our_universe_timeline_v1', JSON.stringify(initial));
    }
  }, []);

  const saveEvents = (updated: TimelineEvent[]) => {
    setEvents(updated);
    localStorage.setItem('our_universe_timeline_v1', JSON.stringify(updated));
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate.trim() || !newDesc.trim()) return;

    const fallbackPhoto = 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=500&auto=format&fit=crop&q=80';

    const newEv: TimelineEvent = {
      id: Date.now().toString(),
      title: newTitle,
      date: newDate,
      description: newDesc,
      photoUrl: newPhoto.trim() || fallbackPhoto,
      mood: newMood,
      music: newMusic.trim() || undefined,
    };

    // Sort timeline chronologically
    const updated = [...events, newEv].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    saveEvents(updated);

    setNewTitle('');
    setNewDate('');
    setNewDesc('');
    setNewPhoto('');
    setNewMusic('');
    setShowAddForm(false);
  };

  const deleteEvent = (id: string) => {
    const updated = events.filter((e) => e.id !== id);
    saveEvents(updated);
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Header section */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-display font-bold text-3xl text-white">Our Timeline</h2>
          <p className="text-gray-400 text-sm">Tracing our beautiful constellation, step by step.</p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-gold to-gold-light text-dark-bg text-xs font-mono uppercase font-bold tracking-wider hover:shadow-lg hover:shadow-gold/15 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Milestone
        </button>
      </div>

      {/* Add form drawer */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 md:p-8 rounded-[28px] border border-white/10 max-w-xl mx-auto space-y-4"
        >
          <h3 className="font-display font-bold text-xl text-gold">Record a New Milestone</h3>
          <form onSubmit={handleAddEvent} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">Milestone Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., First Romantic Picnic 🧺"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">Date</label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">Photo Link</label>
                <input
                  type="url"
                  value={newPhoto}
                  onChange={(e) => setNewPhoto(e.target.value)}
                  placeholder="Direct image link..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">Soundtrack Song</label>
                <input
                  type="text"
                  value={newMusic}
                  onChange={(e) => setNewMusic(e.target.value)}
                  placeholder="e.g., Lover - Taylor Swift"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono text-gold uppercase tracking-wider block">The Chronicle</label>
              <textarea
                required
                rows={3}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="What made this moment magical?"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none resize-none"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 py-3 bg-gold hover:bg-gold-light text-dark-bg font-bold rounded-xl transition-all text-xs font-mono uppercase tracking-wider cursor-pointer"
              >
                Engrave Milestone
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

      {/* Cinematic Timeline Tree */}
      <div className="relative max-w-4xl mx-auto px-4">
        {/* Glow golden connecting line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-gold/50 via-pink-soft/30 to-gold-light/40 shadow-[0_0_8px_0_rgba(212,175,55,0.4)]" />

        {/* Milestone cards mapping */}
        <div className="space-y-16">
          {events.map((ev, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={ev.id}
                className={`flex flex-col md:flex-row items-center justify-between ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                } relative`}
              >
                {/* Node Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-dark-bg border-2 border-gold flex items-center justify-center shadow-[0_0_12px_rgba(212,175,55,0.8)] z-10">
                  <Heart className="w-2.5 h-2.5 text-gold fill-current" />
                </div>

                {/* Card side */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="w-full md:w-[45%] glass-card rounded-[28px] overflow-hidden border border-white/10 hover:border-gold/30 shadow-xl"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img src={ev.photoUrl} alt={ev.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                    <span className="absolute bottom-4 left-4 bg-gold/90 text-dark-bg font-mono text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {ev.date}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="space-y-1.5">
                      <h3 className="font-display font-bold text-xl text-white hover:text-gold transition-colors">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
                        {ev.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5 items-center justify-between">
                      <span className="text-[10px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-gray-400 font-mono">
                        Mood: {ev.mood}
                      </span>
                      {ev.music && (
                        <div className="flex items-center gap-1.5 text-[10px] text-gold font-mono">
                          <Music className="w-3.5 h-3.5 text-gold" />
                          <span>{ev.music}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        onClick={() => deleteEvent(ev.id)}
                        className="text-gray-600 hover:text-red-500 transition-colors p-1"
                        title="Delete Milestone"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>

                {/* Empty side for layout on desktop */}
                <div className="hidden md:block w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

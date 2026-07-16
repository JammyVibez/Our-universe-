import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Calendar, Lock, Unlock, Eye, Save, Trash2, Smile, Zap, Plus, FileText } from 'lucide-react';
import { JournalEntry, UserType } from '../types';

interface JournalViewProps {
  currentUser: UserType;
}

export default function JournalView({ currentUser }: JournalViewProps) {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [activeEntry, setActiveEntry] = useState<JournalEntry | null>(null);
  const [isDraftSaving, setIsDraftSaving] = useState(false);

  // Initial rich sample entries
  useEffect(() => {
    const saved = localStorage.getItem('our_universe_journal_v1');
    if (saved) {
      setEntries(JSON.parse(saved));
    } else {
      const initial: JournalEntry[] = [
        {
          id: '1',
          date: '2025-07-10',
          content: 'Today was exceptionally busy at work, but I took a 10-minute break to listen to our shared Spotify playlist. Hearing Taylor Swift play instantly brought me back to our strolls in Manila. Distance is tough, but you make every hard hour completely worth it. I am so lucky to have you, Anne.',
          mood: 'Nostalgic 🥺',
          energy: 6,
          isPrivate: false,
          writer: 'hamza',
        },
        {
          id: '2',
          date: '2025-07-12',
          content: 'Spent the evening painting in my room while rain poured over Manila. I kept Hamzas voice notes looping in the background. It feels like he is right next to me, breathing in the same room. I wrote down some future dreams of ours in our scrapbook too. Can’t wait for our Switzerland trip.',
          mood: 'Cozy ☕',
          energy: 8,
          isPrivate: false,
          writer: 'anne',
        },
        {
          id: '3',
          date: '2025-07-15',
          content: 'A completely secret thought. I am preparing a special surprise package for Anne’s next visit. Planning to fill it with custom pressed lavender roses and some hand-drawn sketches of us. Keeping this note private so she doesn’t see it!',
          mood: 'Excited ✨',
          energy: 9,
          isPrivate: true,
          writer: 'hamza',
        },
      ];
      setEntries(initial);
      localStorage.setItem('our_universe_journal_v1', JSON.stringify(initial));
    }
  }, []);

  const saveEntries = (updated: JournalEntry[]) => {
    setEntries(updated);
    localStorage.setItem('our_universe_journal_v1', JSON.stringify(updated));
  };

  const handleCreateNewEntry = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    
    // Check if entry for today by current user already exists to prevent duplicates
    const exists = entries.find(e => e.date === todayStr && e.writer === currentUser);
    if (exists) {
      setActiveEntry(exists);
      return;
    }

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: todayStr,
      content: '',
      mood: 'Happy 😊',
      energy: 8,
      isPrivate: false,
      writer: currentUser,
    };

    const updated = [newEntry, ...entries];
    saveEntries(updated);
    setActiveEntry(newEntry);
  };

  const handleUpdateEntryField = (field: keyof JournalEntry, value: any) => {
    if (!activeEntry) return;

    setIsDraftSaving(true);
    const updatedActive = { ...activeEntry, [field]: value };
    setActiveEntry(updatedActive);

    const updatedList = entries.map((e) => {
      if (e.id === activeEntry.id) return updatedActive;
      return e;
    });

    // Simulate subtle auto-save delay
    setTimeout(() => {
      saveEntries(updatedList);
      setIsDraftSaving(false);
    }, 400);
  };

  const deleteEntry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = entries.filter((e) => e.id !== id);
    saveEntries(updated);
    if (activeEntry?.id === id) setActiveEntry(null);
  };

  // Only view public entries, or private entries written by the active user
  const visibleEntries = entries.filter(
    (e) => !e.isPrivate || e.writer === currentUser
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[75vh] items-stretch pb-8">
      {/* Sidebar List of Entries (1 col) */}
      <div className="glass-card rounded-[28px] border border-white/10 p-5 flex flex-col justify-between overflow-hidden h-[300px] lg:h-auto">
        <div className="space-y-4 overflow-hidden flex-1 flex flex-col">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <h3 className="text-xs font-mono text-gold uppercase tracking-widest flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Journal Archives
            </h3>
            <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded font-mono text-gray-400">
              {visibleEntries.length} Logs
            </span>
          </div>

          {/* List scroll wrapper */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
            {visibleEntries.length === 0 ? (
              <p className="text-xs text-gray-500 italic text-center py-8">No pages written yet.</p>
            ) : (
              visibleEntries.map((e) => {
                const isActive = activeEntry?.id === e.id;
                return (
                  <div
                    key={e.id}
                    onClick={() => setActiveEntry(e)}
                    className={`p-3 rounded-2xl border text-left cursor-pointer transition-all flex items-start justify-between gap-3 ${
                      isActive
                        ? 'bg-gold/10 border-gold/40'
                        : 'bg-white/5 border-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-white bg-white/5 px-2 py-0.5 rounded">
                          {e.date}
                        </span>
                        <span className="capitalize text-[9px] font-mono text-gray-400">
                          by {e.writer}
                        </span>
                        {e.isPrivate && (
                          <Lock className="w-3 h-3 text-red-400" />
                        )}
                      </div>
                      <p className="text-xs font-semibold text-gray-200 truncate">{e.content ? e.content : 'Empty page...'}</p>
                    </div>

                    <button
                      onClick={(evt) => deleteEntry(e.id, evt)}
                      className="text-gray-600 hover:text-red-400 p-1 transition-colors cursor-pointer"
                      title="Tear Page out"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Create new daily page trigger */}
        <button
          onClick={handleCreateNewEntry}
          className="w-full py-3.5 mt-4 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold text-xs font-mono uppercase tracking-wider rounded-xl hover:shadow-lg hover:shadow-gold/10 transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Write Today’s Page
        </button>
      </div>

      {/* Editor Content Area (2 cols) */}
      <div className="lg:col-span-2 glass-card rounded-[28px] border border-white/10 p-6 flex flex-col justify-between overflow-hidden">
        {activeEntry ? (
          <div className="flex-1 flex flex-col justify-between space-y-4 overflow-hidden">
            {/* Entry Header controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gold" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Drafting Page</h4>
                  <p className="text-[10px] text-gray-400 font-mono">Date: {activeEntry.date}</p>
                </div>
              </div>

              {/* Private/Shared lock toggle */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-500 font-mono uppercase">
                  {isDraftSaving ? 'Auto-saving...' : 'Draft saved'}
                </span>
                <button
                  onClick={() => handleUpdateEntryField('isPrivate', !activeEntry.isPrivate)}
                  className={`px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider border flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeEntry.isPrivate
                      ? 'bg-red-500/10 text-red-400 border-red-500/20'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  }`}
                >
                  {activeEntry.isPrivate ? (
                    <>
                      <Lock className="w-3 h-3" />
                      Locked: Private
                    </>
                  ) : (
                    <>
                      <Unlock className="w-3 h-3" />
                      Unlocked: Shared
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Editor Workspace */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <textarea
                value={activeEntry.content}
                onChange={(e) => handleUpdateEntryField('content', e.target.value)}
                placeholder="Spill your sweet secrets, memories, worries, or thoughts here..."
                className="w-full flex-1 bg-transparent text-gray-200 placeholder-gray-600 border-none focus:outline-none focus:ring-0 resize-none font-serif text-md md:text-lg leading-relaxed overflow-y-auto pr-1"
              />
            </div>

            {/* Mood and Energy Sliders */}
            <div className="border-t border-white/5 pt-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              {/* Mood selector tag */}
              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-mono text-gold uppercase tracking-wider block flex items-center gap-1.5">
                  <Smile className="w-3.5 h-3.5" />
                  Today’s Mood Tag
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['Happy 😊', 'Cozy ☕', 'Missing You 🥺', 'Tired 🥱', 'Excited ✨'].map((mood) => (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => handleUpdateEntryField('mood', mood)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all cursor-pointer ${
                        activeEntry.mood === mood
                          ? 'bg-gold text-dark-bg border-transparent'
                          : 'bg-white/5 text-gray-300 border-white/5 hover:bg-white/10'
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </div>

              {/* Energy meter */}
              <div className="space-y-1.5 text-left">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono text-gold uppercase tracking-wider block flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" />
                    Energy Level
                  </label>
                  <span className="font-mono text-xs text-gray-400">{activeEntry.energy} / 10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={activeEntry.energy}
                  onChange={(e) => handleUpdateEntryField('energy', parseInt(e.target.value))}
                  className="w-full accent-gold h-1 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>
        ) : (
          /* Empty focused board */
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3">
            <BookOpen className="w-12 h-12 text-gold/30 animate-pulse" />
            <h4 className="font-display font-bold text-lg text-white">No Page Focused</h4>
            <p className="text-xs text-gray-500 max-w-xs leading-relaxed font-sans">
              Select an archival entry from the sidebar, or compose a pristine daily page to chronicle your thoughts.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

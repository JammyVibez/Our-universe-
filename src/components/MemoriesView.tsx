import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Plus, Calendar, Tag, Sparkles, MessageSquare, X, Bookmark } from 'lucide-react';
import { Memory, UserType } from '../types';

interface MemoriesViewProps {
  currentUser: UserType;
}

export default function MemoriesView({ currentUser }: MemoriesViewProps) {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newCategory, setNewCategory] = useState<'Travel' | 'First Dates' | 'Everyday Joy' | 'Milestones'>('Everyday Joy');
  const [commentText, setCommentText] = useState('');
  const [aiRecap, setAiRecap] = useState('');
  const [generatingRecap, setGeneratingRecap] = useState(false);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setNewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Load initial preset memories or user's memories
  useEffect(() => {
    const saved = localStorage.getItem('our_universe_memories_v2');
    if (saved) {
      setMemories(JSON.parse(saved));
    } else {
      const initial: Memory[] = [
        {
          id: 'anne-mem-1',
          title: 'Playful Carrot Whiskers 🥕',
          description: 'Anne sent this super cute photo wearing glasses and carrot whiskers. It always puts the biggest smile on my face!',
          date: '2024-12-15',
          url: '/src/assets/images/anne_photo_1.jpg',
          isFavorite: true,
          category: 'Everyday Joy',
          comments: [
            { sender: 'hamza', text: 'You are literally the cutest human being in existence.', timestamp: 'Dec 15, 2024' }
          ],
          reactions: { '🥰': 5, '🔥': 2 },
          mood: 'Playful'
        },
        {
          id: 'anne-mem-3',
          title: 'Mirror Sun Visor Selfie 🚗',
          description: 'A cozy afternoon car mirror reflection of Anne. Even miles away, seeing her like this makes me feel like we are sharing the same ride.',
          date: '2025-02-05',
          url: '/src/assets/images/anne_photo_3.jpg',
          isFavorite: true,
          category: 'First Dates',
          comments: [
            { sender: 'hamza', text: 'Wishing I was sitting in the passenger seat next to you!', timestamp: 'Feb 05, 2025' }
          ],
          reactions: { '🥺': 4, '❤️': 6 },
          mood: 'Cozy'
        },
        {
          id: 'anne-mem-4',
          title: 'Sweet Candid Pout 🌸',
          description: 'A beautiful off-shoulder morning snapshot that left me breathless. Just Anne being herself in soft morning light.',
          date: '2025-03-20',
          url: '/src/assets/images/anne_photo_4.jpg',
          isFavorite: true,
          category: 'Milestones',
          comments: [
            { sender: 'anne', text: 'Aww thank you baby ❤️', timestamp: 'Mar 21, 2025' }
          ],
          reactions: { '✨': 8, '❤️': 12 },
          mood: 'Romantic'
        },
        {
          id: '1',
          title: 'That Rainy Day in Lagos ☔',
          description: 'We got completely soaked walking near Lekki, ran into a cozy little bistro and drank hot chocolate for 3 hours. Best date of my life.',
          date: '2024-11-14',
          url: 'https://images.unsplash.com/photo-1515549832467-8783363e19b6?w=600&auto=format&fit=crop&q=80',
          isFavorite: true,
          category: 'First Dates',
          comments: [
            { sender: 'anne', text: 'I still have that café napkin we drew on!', timestamp: 'Nov 14, 2024' }
          ],
          reactions: { '❤️': 3 },
          mood: 'Cozy',
          song: 'Perfect - Ed Sheeran',
        },
        {
          id: '2',
          title: 'Stargazing in Hakone Mountains 🌌',
          description: 'Lying on the wooden deck under the clearest mountain sky. We saw three shooting stars and made the exact same wish.',
          date: '2025-02-18',
          url: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=600&auto=format&fit=crop&q=80',
          isFavorite: true,
          category: 'Travel',
          comments: [],
          reactions: { '✨': 4 },
          mood: 'Ethereal',
        },
        {
          id: '3',
          title: 'Our First FaceTime Coffee Date ☕',
          description: 'Since we are 12,380 km apart, we set up our cups at the exact same hour. My sunrise, your sunset. Distance disappears.',
          date: '2024-05-02',
          url: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&auto=format&fit=crop&q=80',
          isFavorite: false,
          category: 'Everyday Joy',
          comments: [],
          reactions: { '🥺': 2 },
        },
        {
          id: '4',
          title: 'Anne visiting Nigeria - First Airport Hug! ✈️',
          description: 'I saw you walk through the arrivals gate and my heart stopped. Running into your arms was the most real moment of my life.',
          date: '2025-05-15',
          url: 'https://images.unsplash.com/photo-1530521951415-347312c3a1ad?w=600&auto=format&fit=crop&q=80',
          isFavorite: true,
          category: 'Milestones',
          comments: [
            { sender: 'hamza', text: 'I am holding you forever next time.', timestamp: 'May 16, 2025' }
          ],
        },
      ];
      setMemories(initial);
      localStorage.setItem('our_universe_memories_v2', JSON.stringify(initial));
    }
  }, []);

  const saveMemories = (updated: Memory[]) => {
    setMemories(updated);
    localStorage.setItem('our_universe_memories_v2', JSON.stringify(updated));
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;

    // Use a lovely default image from unsplash if they didn't provide one
    const fallbackImage = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=80';
    const finalUrl = newUrl.trim() || fallbackImage;

    const newMem: Memory = {
      id: Date.now().toString(),
      title: newTitle,
      description: newDesc,
      date: new Date().toISOString().split('T')[0],
      url: finalUrl,
      isFavorite: false,
      category: newCategory,
      comments: [],
      reactions: {},
    };

    const updated = [newMem, ...memories];
    saveMemories(updated);

    // Reset fields
    setNewTitle('');
    setNewDesc('');
    setNewUrl('');
    setShowAddForm(false);
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = memories.map((m) => {
      if (m.id === id) return { ...m, isFavorite: !m.isFavorite };
      return m;
    });
    saveMemories(updated);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMemory || !commentText.trim()) return;

    const newComment = {
      sender: currentUser,
      text: commentText,
      timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };

    const updated = memories.map((m) => {
      if (m.id === selectedMemory.id) {
        const currentComments = m.comments || [];
        return { ...m, comments: [...currentComments, newComment] };
      }
      return m;
    });

    saveMemories(updated);
    
    // Update selected memory focus state
    const currentMem = updated.find(m => m.id === selectedMemory.id);
    if (currentMem) setSelectedMemory(currentMem);

    setCommentText('');
  };

  // Call server-side Gemini API to generate Monthly Memory Recap
  const generateAIRecap = async () => {
    setGeneratingRecap(true);
    setAiRecap('');
    try {
      // Gather memory text to send to AI
      const dataPayload = memories.map((m) => ({
        title: m.title,
        description: m.description,
        date: m.date,
        category: m.category,
      }));

      const res = await fetch('/api/gemini/recap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ memories: dataPayload }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.recap) {
          setAiRecap(data.recap);
        }
      } else {
        setAiRecap('Distance fails to stop our love, but we had a minor digital hiccup connecting to the stars. Let us try recap again in a moment!');
      }
    } catch (err) {
      console.error(err);
      setAiRecap('Our connection is infinite, but we couldn’t reach the AI Recap servers. Please check your internet or configuration!');
    } finally {
      setGeneratingRecap(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header section with add button and AI summary button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-display font-bold text-3xl text-white">Our Scrapbook</h2>
          <p className="text-gray-400 text-sm">Every beautiful milestone, preserved in digital eternity.</p>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={generateAIRecap}
            disabled={generatingRecap}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gold/10 text-gold border border-gold/25 text-xs font-mono uppercase font-bold tracking-wider hover:bg-gold/20 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {generatingRecap ? 'Consulting Stars...' : 'AI Monthly Recap'}
          </button>
          
          <button
            onClick={() => setShowAddForm(true)}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-gold to-gold-light text-dark-bg text-xs font-bold font-mono uppercase tracking-wider hover:shadow-lg hover:shadow-gold/15 cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Add Memory
          </button>
        </div>
      </div>

      {/* AI Recap Output Drawer */}
      {aiRecap && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card glow-border p-6 rounded-[28px] relative overflow-hidden"
        >
          <div className="absolute top-4 right-4">
            <button
              onClick={() => setAiRecap('')}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 text-gold text-xs font-mono uppercase tracking-widest mb-4">
            <Sparkles className="w-4 h-4 text-gold" />
            AI Biographer Recaps Our Month
          </div>
          
          <div className="prose prose-invert max-w-none text-gray-300 font-serif leading-relaxed text-sm md:text-md space-y-4">
            {aiRecap.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </motion.div>
      )}

      {/* Add Memory Modal Overlay */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md glass-card p-8 rounded-[32px] border border-white/10 relative"
          >
            <button
              onClick={() => setShowAddForm(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white bg-white/5 p-2 rounded-xl cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-display font-bold text-2xl text-gold mb-2">Preserve a Moment</h3>
            <p className="text-gray-400 text-xs mb-6 font-sans">Save a photograph and memory into Hamza and Anne’s scrapbook.</p>

            <form onSubmit={handleAddMemory} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Memory Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Cooking Sushi over video call! 🍣"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold/50"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Scrapbook Photo</label>
                <div className="flex gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleImageFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-white/5 border border-white/10 hover:border-gold/30 rounded-xl text-xs font-mono text-gray-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    Upload File
                  </button>
                  <input
                    type="url"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    placeholder="Or paste image URL link..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-[11px] text-gray-300 focus:outline-none focus:border-gold/50"
                  />
                </div>
                {newUrl && (
                  <div className="mt-2 h-20 w-32 rounded-lg overflow-hidden border border-white/10 relative">
                    <img src={newUrl} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setNewUrl('')}
                      className="absolute top-1 right-1 p-1 bg-black/75 rounded-full text-red-400 hover:text-red-500 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e: any) => setNewCategory(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold/50 text-white"
                  >
                    <option value="Everyday Joy">Everyday Joy</option>
                    <option value="Travel">Travel</option>
                    <option value="First Dates">First Dates</option>
                    <option value="Milestones">Milestones</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Date</label>
                  <input
                    type="date"
                    defaultValue={new Date().toISOString().split('T')[0]}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold/50 text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">The Story</label>
                <textarea
                  required
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="What was the laughter? What did you speak about?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold/50 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 mt-2 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-semibold rounded-xl hover:shadow-xl hover:shadow-gold/10 transition-all cursor-pointer"
              >
                Seal Memory
              </button>
            </form>
          </motion.div>
        </div>
      )}

      {/* Grid of memories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {memories.map((m) => (
          <motion.div
            key={m.id}
            onClick={() => setSelectedMemory(m)}
            className="glass-card rounded-[28px] overflow-hidden border border-white/10 group cursor-pointer hover:border-gold/30 hover:shadow-2xl hover:shadow-gold/5 transition-all flex flex-col justify-between"
          >
            {/* Image banner */}
            <div className="h-48 overflow-hidden relative">
              <img
                src={m.url}
                alt={m.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg to-transparent opacity-60" />
              
              {/* Category tags */}
              <div className="absolute top-4 left-4 flex gap-1">
                <span className="text-[9px] font-mono uppercase bg-dark-bg/80 text-gold px-2.5 py-1 rounded-full border border-white/10 tracking-widest">
                  {m.category}
                </span>
              </div>

              {/* Heart pin toggle */}
              <button
                onClick={(e) => toggleFavorite(m.id, e)}
                className="absolute top-4 right-4 p-2 rounded-full bg-dark-bg/60 border border-white/10 hover:bg-gold hover:text-dark-bg text-white transition-all cursor-pointer"
              >
                <Heart className={`w-3.5 h-3.5 ${m.isFavorite ? 'fill-current text-red-500' : ''}`} />
              </button>
            </div>

            {/* Inner description text */}
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-1">
                <p className="text-[10px] font-mono text-gray-500 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {m.date}
                </p>
                <h4 className="font-semibold text-white group-hover:text-gold transition-colors text-lg line-clamp-1">
                  {m.title}
                </h4>
                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {m.description}
                </p>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-white/5 text-[10px] font-mono text-gray-500">
                <span>{m.comments?.length || 0} Comments</span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-gold" />
                  Open Scrapbook
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Immersive Photo Viewer Modal */}
      {selectedMemory && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-lg z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-4xl glass-card rounded-[32px] border border-white/10 overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[85vh] relative"
          >
            <button
              onClick={() => setSelectedMemory(null)}
              className="absolute top-6 right-6 md:top-6 md:right-6 text-gray-400 hover:text-white bg-dark-bg/60 p-2 rounded-xl z-20 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Photo Column */}
            <div className="h-[300px] md:h-full relative overflow-hidden bg-black flex items-center">
              <img
                src={selectedMemory.url}
                alt={selectedMemory.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
            </div>

            {/* Content & Comments Column */}
            <div className="p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[450px] md:max-h-full">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase bg-gold/10 text-gold px-2.5 py-1 rounded-full border border-gold/15">
                    {selectedMemory.category}
                  </span>
                  <p className="text-xs text-gray-500 font-mono flex items-center gap-1 mt-2">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedMemory.date}
                  </p>
                  <h3 className="font-display font-bold text-2xl text-white pt-1">{selectedMemory.title}</h3>
                </div>

                <p className="text-sm text-gray-300 leading-relaxed font-sans font-light">
                  {selectedMemory.description}
                </p>

                {selectedMemory.song && (
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-3 text-xs text-gray-400">
                    🎵 Listening to: <span className="text-gold font-semibold">{selectedMemory.song}</span>
                  </div>
                )}
              </div>

              {/* Comments Section */}
              <div className="border-t border-white/10 pt-6 mt-6 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-widest text-gold">Comments & Echoes</h4>
                
                <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2">
                  {(!selectedMemory.comments || selectedMemory.comments.length === 0) ? (
                    <p className="text-xs text-gray-500 italic">No whispers on this photo yet. Say something sweet below!</p>
                  ) : (
                    selectedMemory.comments.map((comm, idx) => (
                      <div key={idx} className="bg-white/5 p-3 rounded-xl border border-white/5 text-xs space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-gold capitalize text-[10px]">{comm.sender}</span>
                          <span className="text-[9px] text-gray-500 font-mono">{comm.timestamp}</span>
                        </div>
                        <p className="text-gray-300 leading-relaxed">{comm.text}</p>
                      </div>
                    ))
                  )}
                </div>

                {/* Comment Input */}
                <form onSubmit={handleAddComment} className="flex gap-2 pt-2">
                  <input
                    type="text"
                    required
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Leave a comment..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold/50"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-gold hover:bg-gold-light text-dark-bg font-semibold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    Send
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

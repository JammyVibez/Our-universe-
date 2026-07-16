import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Search, Edit2, Save, History, Plus, X, Camera, Sparkles, Upload } from 'lucide-react';
import { AboutAnneSection, UserType } from '../types';

interface AboutAnneViewProps {
  currentUser: UserType;
}

interface Polaroid {
  url: string;
  caption: string;
  date: string;
  rotation: string;
}

export default function AboutAnneView({ currentUser }: AboutAnneViewProps) {
  const [activeProfile, setActiveProfile] = useState<'anne' | 'hamza'>('anne');
  const [anneSections, setAnneSections] = useState<AboutAnneSection[]>([]);
  const [hamzaSections, setHamzaSections] = useState<AboutAnneSection[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [editPhoto, setEditPhoto] = useState('');
  const [showHistoryId, setShowHistoryId] = useState<string | null>(null);

  // Polaroid states
  const [polaroids, setPolaroids] = useState<Polaroid[]>([]);
  const [selectedPolaroidIdx, setSelectedPolaroidIdx] = useState<number | null>(null);
  const [editPolaroidCaption, setEditPolaroidCaption] = useState('');
  const [editPolaroidDate, setEditPolaroidDate] = useState('');
  const [editPolaroidUrl, setEditPolaroidUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cardFileInputRef = useRef<HTMLInputElement>(null);

  // Load section entries
  useEffect(() => {
    // Load Polaroids
    const savedPolaroids = localStorage.getItem('our_universe_polaroids_v1');
    if (savedPolaroids) {
      setPolaroids(JSON.parse(savedPolaroids));
    } else {
      const initialPolaroids: Polaroid[] = [
        {
          url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
          caption: 'Playful bunny & carrot filters 🥕',
          date: 'Dec 2024',
          rotation: '-rotate-3'
        },
        {
          url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400',
          caption: 'Halftone doggy mood 🐶',
          date: 'Jan 2025',
          rotation: 'rotate-2'
        },
        {
          url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400',
          caption: 'Mirror vanity selfie 🚗',
          date: 'Feb 2025',
          rotation: '-rotate-1'
        },
        {
          url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
          caption: 'Candid morning pout 🌸',
          date: 'Mar 2025',
          rotation: 'rotate-3'
        },
        {
          url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
          caption: 'Vintage hand-on-chin pose 🎨',
          date: 'Apr 2025',
          rotation: '-rotate-2'
        }
      ];
      setPolaroids(initialPolaroids);
      localStorage.setItem('our_universe_polaroids_v1', JSON.stringify(initialPolaroids));
    }

    const savedAnne = localStorage.getItem('our_universe_about_anne_v2');
    if (savedAnne) {
      setAnneSections(JSON.parse(savedAnne));
    } else {
      const initial: AboutAnneSection[] = [
        {
          id: '1',
          category: 'Favorites',
          title: 'Favorite Drinks & Foods 🍜',
          content: 'Warm Matcha Lattes with oat milk (slightly sweetened!), steaming Hot Tonkotsu Ramen, and anything chocolate-flavored.',
          photoUrl: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&auto=format&fit=crop&q=80',
          updatedAt: '2024-12-05',
          updatedBy: 'anne',
          history: [
            { updatedAt: '2024-05-10', content: 'Warm Green Tea and Sushi.', updatedBy: 'anne' }
          ],
        },
        {
          id: '2',
          category: 'Dreams',
          title: 'Future Adventures & Destinations ✈️',
          content: 'I want to rent a small wooden cottage on the coast of Iceland to watch the northern lights together. Also, walking under the cherry blossoms in Kyoto next spring.',
          photoUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&auto=format&fit=crop&q=80',
          updatedAt: '2025-01-20',
          updatedBy: 'anne',
          history: [],
        },
        {
          id: '3',
          category: 'Comforts',
          title: 'Things That Instantly Calm Me 🧸',
          content: 'Rain sounds tapping against the window, cozy oversized wool sweaters, hearing Hamza laugh, and drinking a warm mug of chamomile tea while reading.',
          photoUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&auto=format&fit=crop&q=80',
          updatedAt: '2025-03-12',
          updatedBy: 'anne',
          history: [],
        },
        {
          id: '4',
          category: 'Love Language',
          title: 'How I Feel Safe & Cherished 💞',
          content: 'Words of Affirmation and Quality Time. Hearing sweet audio notes during my Manila morning, or simply sitting in silent video calls while studying.',
          photoUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&auto=format&fit=crop&q=80',
          updatedAt: '2025-06-02',
          updatedBy: 'anne',
          history: [],
        },
      ];
      setAnneSections(initial);
      localStorage.setItem('our_universe_about_anne_v2', JSON.stringify(initial));
    }

    const savedHamza = localStorage.getItem('our_universe_about_hamza_v2');
    if (savedHamza) {
      setHamzaSections(JSON.parse(savedHamza));
    } else {
      const initialHamza: AboutAnneSection[] = [
        {
          id: 'h1',
          category: 'Favorites',
          title: 'Favorite Drinks & Foods 🍗',
          content: 'Spicy Jollof Rice with roasted plantain (Dodo), tender Suya with onions, and a cold fruity Chapman drink.',
          photoUrl: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&auto=format&fit=crop&q=80',
          updatedAt: '2024-12-05',
          updatedBy: 'hamza',
          history: [],
        },
        {
          id: 'h2',
          category: 'Dreams',
          title: 'Future Adventures & Destinations ✈️',
          content: 'Taking a cozy weekend road trip through the beautiful Obudu Mountain Resort, surfing together at the white-sand beaches of Boracay in the Philippines, and traveling through Europe.',
          photoUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format&fit=crop&q=80',
          updatedAt: '2025-01-20',
          updatedBy: 'hamza',
          history: [],
        },
        {
          id: 'h3',
          category: 'Comforts',
          title: 'Things That Instantly Calm Me 🎧',
          content: 'The soothing rhythm of Afrobeat music, hearing Anne’s sweet morning voice note, drinking ginger lemon tea on a rainy evening, and writing poetry late at night.',
          photoUrl: 'https://images.unsplash.com/photo-1484755560695-a4c7300c5c29?w=400&auto=format&fit=crop&q=80',
          updatedAt: '2025-03-12',
          updatedBy: 'hamza',
          history: [],
        },
        {
          id: 'h4',
          category: 'Love Language',
          title: 'How I Feel Safe & Cherished 💖',
          content: 'Words of affirmation in the morning when waking up in Nigeria, acts of service like making playlists, and reading through our shared scrapbook or journals.',
          photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
          updatedAt: '2025-06-02',
          updatedBy: 'hamza',
          history: [],
        },
      ];
      setHamzaSections(initialHamza);
      localStorage.setItem('our_universe_about_hamza_v2', JSON.stringify(initialHamza));
    }
  }, []);

  const sections = activeProfile === 'anne' ? anneSections : hamzaSections;

  const saveSections = (updated: AboutAnneSection[]) => {
    if (activeProfile === 'anne') {
      setAnneSections(updated);
      localStorage.setItem('our_universe_about_anne_v2', JSON.stringify(updated));
    } else {
      setHamzaSections(updated);
      localStorage.setItem('our_universe_about_hamza_v2', JSON.stringify(updated));
    }
  };

  const handleEdit = (sec: AboutAnneSection) => {
    setEditingSectionId(sec.id);
    setEditContent(sec.content);
    setEditPhoto(sec.photoUrl || '');
  };

  const handleSave = (id: string) => {
    const updated = sections.map((sec) => {
      if (sec.id === id) {
        // Only append history if content actually changed
        const hasChanged = sec.content !== editContent || sec.photoUrl !== editPhoto;
        const history = [...sec.history];
        if (hasChanged) {
          history.push({
            updatedAt: sec.updatedAt,
            content: sec.content,
            updatedBy: sec.updatedBy,
          });
        }

        return {
          ...sec,
          content: editContent,
          photoUrl: editPhoto || undefined,
          updatedAt: new Date().toISOString().split('T')[0],
          updatedBy: currentUser,
          history,
        };
      }
      return sec;
    });

    saveSections(updated);
    setEditingSectionId(null);
  };

  // Base64 file reader helper
  const processImageFile = (e: React.ChangeEvent<HTMLInputElement>, onSuccess: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onSuccess(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Save the custom polaroid edits
  const handleSavePolaroid = () => {
    if (selectedPolaroidIdx === null) return;
    const updated = [...polaroids];
    updated[selectedPolaroidIdx] = {
      ...updated[selectedPolaroidIdx],
      url: editPolaroidUrl || updated[selectedPolaroidIdx].url,
      caption: editPolaroidCaption || updated[selectedPolaroidIdx].caption,
      date: editPolaroidDate || updated[selectedPolaroidIdx].date,
    };
    setPolaroids(updated);
    localStorage.setItem('our_universe_polaroids_v1', JSON.stringify(updated));
    setSelectedPolaroidIdx(null);
  };

  const filteredSections = sections.filter(
    (sec) =>
      sec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sec.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sec.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-16">
      
      {/* Dynamic Tab Switcher */}
      <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 w-fit">
        <button
          onClick={() => {
            setActiveProfile('anne');
            setEditingSectionId(null);
          }}
          className={`px-5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
            activeProfile === 'anne'
              ? 'bg-gradient-to-r from-gold to-gold-light text-dark-bg shadow-md font-bold'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          🌸 About Anne
        </button>
        <button
          onClick={() => {
            setActiveProfile('hamza');
            setEditingSectionId(null);
          }}
          className={`px-5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
            activeProfile === 'hamza'
              ? 'bg-gradient-to-r from-gold to-gold-light text-dark-bg shadow-md font-bold'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          🪐 About Hamza
        </button>
      </div>

      {/* Anne's Polaroid Gallery */}
      {activeProfile === 'anne' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 bg-white/5 border border-white/10 p-6 rounded-[28px]"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-gold animate-bounce" />
              <h3 className="font-display font-bold text-xl text-white">Anne's Polaroid Archives</h3>
              <span className="text-[10px] bg-gold/10 text-gold font-mono px-2 py-0.5 rounded border border-gold/15 font-bold">Editable Scrapbook</span>
            </div>
            <p className="text-[11px] text-gray-500 font-mono italic hidden sm:block">Click on any polaroid to edit or upload your image! 📸</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 pt-2">
            {polaroids.map((p, idx) => (
              <motion.div
                key={idx}
                onClick={() => {
                  setSelectedPolaroidIdx(idx);
                  setEditPolaroidCaption(p.caption);
                  setEditPolaroidDate(p.date);
                  setEditPolaroidUrl(p.url);
                }}
                whileHover={{ scale: 1.06, rotate: 0, zIndex: 20 }}
                className={`bg-white p-2.5 pb-5 rounded-sm shadow-2xl transition-all duration-300 ${p.rotation} border border-gray-100 cursor-pointer flex flex-col justify-between`}
                style={{ boxShadow: '0 10px 25px -8px rgba(0,0,0,0.6)' }}
              >
                <div className="aspect-[3/4] overflow-hidden rounded-xs bg-neutral-100 relative group">
                  <img
                    src={p.url}
                    alt={p.caption}
                    className="w-full h-full object-cover filter contrast-[1.01] brightness-[1.01]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Edit label overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                    <Edit2 className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="mt-3.5 space-y-0.5 text-center">
                  <p className="text-[10px] font-serif text-neutral-800 leading-tight font-bold italic tracking-tight">{p.caption}</p>
                  <p className="text-[8px] font-mono text-neutral-400 font-bold tracking-wider uppercase">{p.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Edit Polaroid Overlay Modal */}
      {selectedPolaroidIdx !== null && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md glass-card p-8 rounded-[32px] border border-white/10 relative space-y-6"
          >
            <button
              onClick={() => setSelectedPolaroidIdx(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white bg-white/5 p-2 rounded-xl cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <h3 className="font-display font-bold text-2xl text-gold">Customize Polaroid</h3>
              <p className="text-gray-400 text-xs mt-1">Upload an image directly from your device or modify its details.</p>
            </div>

            {/* Polaroid Preview */}
            <div className="bg-white p-3 pb-8 rounded-sm shadow-xl max-w-[180px] mx-auto text-center border border-gray-100">
              <div className="aspect-[3/4] overflow-hidden bg-neutral-100 rounded-xs">
                <img
                  src={editPolaroidUrl}
                  alt="Polaroid Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 text-[9px] font-serif text-neutral-800 leading-tight font-bold italic">{editPolaroidCaption || 'Caption here'}</p>
              <p className="text-[7px] font-mono text-neutral-400 tracking-wider uppercase mt-1">{editPolaroidDate || 'Date here'}</p>
            </div>

            {/* Inputs & File uploader */}
            <div className="space-y-4">
              
              {/* Device file uploader input */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-gold block font-bold">Image file upload</label>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={(e) => processImageFile(e, (base64) => setEditPolaroidUrl(base64))}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-3 bg-white/5 border border-white/10 hover:border-gold/30 hover:bg-gold/5 rounded-xl text-xs font-mono font-semibold flex items-center justify-center gap-2 text-white cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-gold" />
                  Select File from Device
                </button>
              </div>

              {/* Or manual URL fallback */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-gold block font-bold">Or Image URL</label>
                <input
                  type="text"
                  value={editPolaroidUrl}
                  onChange={(e) => setEditPolaroidUrl(e.target.value)}
                  placeholder="Paste direct web image link..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-gold block font-bold">Caption</label>
                  <input
                    type="text"
                    value={editPolaroidCaption}
                    onChange={(e) => setEditPolaroidCaption(e.target.value)}
                    placeholder="Bunny filters 🥕"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-gold block font-bold">Handwritten Date</label>
                  <input
                    type="text"
                    value={editPolaroidDate}
                    onChange={(e) => setEditPolaroidDate(e.target.value)}
                    placeholder="Dec 2024"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleSavePolaroid}
                className="w-full py-3.5 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold rounded-xl text-xs font-mono uppercase tracking-wider hover:shadow-xl hover:shadow-gold/10 transition-all cursor-pointer"
              >
                Apply Polaroid Customization
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Search & Header banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-display font-bold text-3xl text-white">
            {activeProfile === 'anne' ? 'About Anne' : 'About Hamza'}
          </h2>
          <p className="text-gray-400 text-sm">
            {activeProfile === 'anne'
              ? "Anne's cozy encyclopedic notebook of favorites, comforts, and childhood archives."
              : "Hamza's cozy notebook of dreams, comforts, and things that make his soul spark."}
          </p>
        </div>

        {/* Search bar */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeProfile === 'anne' ? "Search Anne's favorites..." : "Search Hamza's favorites..."}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-xs focus:outline-none focus:border-gold/50 text-white"
          />
        </div>
      </div>

      {/* Grid of Section cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSections.map((sec) => {
          const isEditing = editingSectionId === sec.id;
          return (
            <motion.div
              key={sec.id}
              layout
              className="glass-card rounded-[28px] overflow-hidden border border-white/10 hover:border-gold/20 hover:shadow-xl transition-all p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Header info */}
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-mono uppercase bg-gold/10 text-gold px-2.5 py-1 rounded-full border border-gold/15 tracking-widest font-bold">
                    {sec.category}
                  </span>
                  
                  {/* Actions tray */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowHistoryId(showHistoryId === sec.id ? null : sec.id)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-gold/10 text-gray-400 hover:text-gold transition-all cursor-pointer border border-white/5"
                      title="View Revision History"
                    >
                      <History className="w-3.5 h-3.5" />
                    </button>
                    
                    {isEditing ? (
                      <button
                        onClick={() => handleSave(sec.id)}
                        className="p-2 rounded-xl bg-gold text-dark-bg font-bold transition-all cursor-pointer"
                        title="Save Draft"
                      >
                        <Save className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEdit(sec)}
                        className="p-2 rounded-xl bg-white/5 hover:bg-gold/10 text-gray-400 hover:text-gold transition-all cursor-pointer border border-white/5"
                        title="Edit Section"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="font-display font-semibold text-lg text-white">{sec.title}</h3>

                {/* Content body */}
                {isEditing ? (
                  <div className="space-y-4">
                    <textarea
                      rows={3}
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-gray-200 focus:outline-none focus:border-gold"
                    />
                    
                    {/* Integrated Device image uploader */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Upload className="w-3.5 h-3.5 text-gold" />
                        <span className="text-[10px] font-mono uppercase text-gray-400">Card Image Customizer</span>
                      </div>
                      
                      <div className="flex gap-2">
                        <input
                          type="file"
                          ref={cardFileInputRef}
                          accept="image/*"
                          onChange={(e) => processImageFile(e, (base64) => setEditPhoto(base64))}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => cardFileInputRef.current?.click()}
                          className="px-4 py-2.5 bg-white/5 border border-white/10 hover:border-gold/30 rounded-xl text-xs font-mono text-gray-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5 text-gold" />
                          Upload Device File
                        </button>
                        <input
                          type="url"
                          value={editPhoto}
                          onChange={(e) => setEditPhoto(e.target.value)}
                          placeholder="Or paste image URL link..."
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-[11px] text-gray-300 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">{sec.content}</p>
                )}
              </div>

              {/* Photo representation if exists */}
              {!isEditing && sec.photoUrl && (
                <div className="h-32 rounded-xl overflow-hidden mt-2 relative">
                  <img src={sec.photoUrl} alt={sec.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              )}

              {/* Revision History panel overlay */}
              <AnimatePresence>
                {showHistoryId === sec.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-white/5 pt-4 mt-2 space-y-2.5 overflow-hidden"
                  >
                    <div className="flex justify-between items-center text-[10px] font-mono text-gold uppercase tracking-wider font-bold">
                      <span>Revision History Logs</span>
                      <span>{sec.history.length} iterations</span>
                    </div>

                    <div className="space-y-2 max-h-[120px] overflow-y-auto pr-1">
                      {sec.history.length === 0 ? (
                        <p className="text-[10px] text-gray-500 italic">This is the original version. No edits yet.</p>
                      ) : (
                        sec.history.map((hist, index) => (
                          <div key={index} className="bg-white/5 p-2 rounded-lg border border-white/5 text-[10px] space-y-1 text-gray-400">
                            <div className="flex justify-between items-center">
                              <span className="capitalize font-semibold text-gold">Edited by {hist.updatedBy}</span>
                              <span className="font-mono">{hist.updatedAt}</span>
                            </div>
                            <p className="line-clamp-2">{hist.content}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Last updated footer */}
              <div className="text-[9px] font-mono text-gray-500 flex justify-between pt-2 border-t border-white/5">
                <span>Last Edit: {sec.updatedAt}</span>
                <span className="capitalize">Author: {sec.updatedBy}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

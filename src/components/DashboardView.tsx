import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, Heart, Calendar, Music, Sparkles, MessageSquareHeart, Smile, ChevronRight } from 'lucide-react';
import { UserType } from '../types';

interface DashboardViewProps {
  currentUser: UserType;
  onNavigate: (tab: string) => void;
  birthdayMode: boolean;
  toggleBirthdayMode: () => void;
}

export default function DashboardView({
  currentUser,
  onNavigate,
  birthdayMode,
  toggleBirthdayMode,
}: DashboardViewProps) {
  const [currentMood, setCurrentMood] = useState<{ [key: string]: string }>({
    anne: 'Missing You 🥺',
    hamza: 'Cozy ☕',
  });
  const [prompt, setPrompt] = useState('If we could build a small greenhouse anywhere in the world, what flowers would we plant inside first?');
  const [loadingPrompt, setLoadingPrompt] = useState(false);
  const [nigeriaTime, setNigeriaTime] = useState('');
  const [philippinesTime, setPhilippinesTime] = useState('');
  const [daysTogether, setDaysTogether] = useState(628);
  const [activeAffirmation, setActiveAffirmation] = useState('');

  // Load Daily Affirmation
  useEffect(() => {
    const savedAff = localStorage.getItem('our_universe_affirmations');
    const savedIndex = localStorage.getItem('our_universe_active_affirmation_index') || '0';
    if (savedAff) {
      const arr = JSON.parse(savedAff);
      const idx = parseInt(savedIndex);
      if (arr && arr[idx]) {
        setActiveAffirmation(arr[idx]);
      } else if (arr && arr[0]) {
        setActiveAffirmation(arr[0]);
      }
    } else {
      const defaultAffs = [
        "You are my favorite thought every morning and my last prayer every night. ❤️",
        "Distance is only temporary, but our love is eternal. 🌌",
        "No matter how many miles separate us, we are under the same beautiful sky. ✨"
      ];
      setActiveAffirmation(defaultAffs[0]);
      localStorage.setItem('our_universe_affirmations', JSON.stringify(defaultAffs));
    }
  }, []);

  // Timezones for Hamza (Nigeria) and Anne (Philippines)
  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      
      // Nigeria time (West Africa Time - GMT +1)
      const nigeriaOptions: Intl.DateTimeFormatOptions = {
        timeZone: 'Africa/Lagos',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setNigeriaTime(new Intl.DateTimeFormat('en-US', nigeriaOptions).format(now));

      // Philippines time (Philippine Standard Time - GMT +8)
      const philippinesOptions: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Manila',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setPhilippinesTime(new Intl.DateTimeFormat('en-US', philippinesOptions).format(now));
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch AI daily question
  const fetchAIPrompt = async () => {
    setLoadingPrompt(true);
    try {
      const res = await fetch('/api/gemini/prompt');
      if (res.ok) {
        const data = await res.json();
        if (data.prompt) setPrompt(data.prompt);
      }
    } catch (err) {
      console.error('Error fetching prompt from backend, using fallback:', err);
    } finally {
      setLoadingPrompt(false);
    }
  };

  // Get localized dynamic greeting depending on current local hour of the viewer
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good Morning, My Sunshine ☀️';
    if (hours < 17) return 'Good Afternoon, My Golden Light 🍂';
    if (hours < 21) return 'Good Evening, My Sunset Sparkle 🌅';
    return 'Good Night, My Constellation 🌟';
  };

  const selectMood = (moodStr: string) => {
    setCurrentMood((prev) => ({
      ...prev,
      [currentUser]: moodStr,
    }));
  };

  const moodsList = [
    { text: 'Happy 😊', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    { text: 'Cozy ☕', color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    { text: 'Missing You 🥺', color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' },
    { text: 'Sleepy 🥱', color: 'bg-purple-500/10 text-purple-400 border-purple-500/20' },
    { text: 'Excited ✨', color: 'bg-pink-500/10 text-pink-400 border-pink-500/20' },
  ];

  // Calculate countdown to Anne's birthday (April 26)
  const getBirthdayCountdown = () => {
    const today = new Date();
    let bdayYear = today.getFullYear();
    // Anne's Birthday: April 26 (month index 3)
    let bday = new Date(bdayYear, 3, 26);
    if (today > bday) {
      bday = new Date(bdayYear + 1, 3, 26);
    }
    const diffTime = Math.abs(bday.getTime() - today.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner with dynamic greetings */}
      <div className="relative rounded-[32px] overflow-hidden p-8 md:p-12 glass-card border border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-3 z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-gold text-sm font-mono tracking-widest uppercase"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            Connected Private Link
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl md:text-5xl leading-tight"
          >
            {getGreeting()}
          </motion.h2>
          <p className="text-gray-400 text-sm md:text-md">
            Logged in as <span className="text-white capitalize font-semibold">{currentUser}</span>. 
            Distance between Nigeria and the Philippines is just numbers when hearts are combined.
          </p>
        </div>

        {/* Quick birthday toggle for user experience review */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleBirthdayMode}
          className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider font-semibold shadow-lg transition-all cursor-pointer z-10 border ${
            birthdayMode
              ? 'bg-gradient-to-r from-red-500 via-pink-500 to-amber-500 text-white border-transparent shadow-pink-500/20'
              : 'bg-white/5 text-gold border-gold/30 hover:bg-gold/10'
          }`}
        >
          {birthdayMode ? '🎉 Birthday Mode: Active' : '🎂 Test Birthday Mode'}
        </motion.button>
      </div>

      {/* Daily Affirmation Banner */}
      {activeAffirmation && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden p-6 rounded-[24px] bg-gradient-to-r from-pink-500/10 via-rose-500/15 to-amber-500/10 border border-pink-500/20 shadow-xl flex items-center gap-4 group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl group-hover:scale-125 transition-transform" />
          <div className="w-12 h-12 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400 border border-pink-500/20 shrink-0">
            <Heart className="w-5 h-5 fill-current animate-pulse text-rose-500" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[9px] font-mono uppercase tracking-widest text-pink-400 font-bold block">Affirmation of the Day</span>
            <p className="text-sm font-medium text-pink-100 leading-relaxed italic font-serif">
              "{activeAffirmation}"
            </p>
          </div>
        </motion.div>
      )}

      {/* Main Grid widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* LDR clocks widget */}
        <div className="glass-card glow-border p-6 rounded-[28px] space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono text-gold uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4" />
              LDR Clocks
            </h3>
            <span className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded-md text-gray-400 font-mono">
              12,382 km
            </span>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div>
                <p className="text-xs text-gray-400 font-mono">HAMZA • NIGERIA</p>
                <p className="text-2xl font-semibold text-white tracking-tight">{nigeriaTime || '08:12 AM'}</p>
              </div>
              <span className="text-xs px-2 py-1 bg-amber-500/10 text-amber-400 rounded-md border border-amber-500/10 font-mono">
                WAT (GMT+1)
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 font-mono">ANNE • PHILIPPINES</p>
                <p className="text-2xl font-semibold text-white tracking-tight">{philippinesTime || '04:12 PM'}</p>
              </div>
              <span className="text-xs px-2 py-1 bg-pink-500/10 text-pink-400 rounded-md border border-pink-500/10 font-mono">
                PST (GMT+8)
              </span>
            </div>
          </div>

          <p className="text-[11px] text-gray-500 text-center italic mt-2">
            "Your night is my day, but your heart is my home."
          </p>
        </div>

        {/* Relationship Stats Counter */}
        <div className="glass-card glow-border p-6 rounded-[28px] text-center flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-gold/5 blur-xl group-hover:bg-gold/10 transition-all" />
          <div className="flex justify-center">
            <Heart className="w-8 h-8 text-gold fill-current animate-bounce" />
          </div>

          <div className="space-y-1 my-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400">Days of Love</h4>
            <div className="text-5xl md:text-6xl font-display font-extrabold text-white tracking-tight bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
              {daysTogether}
            </div>
            <p className="text-xs text-gray-500 font-mono">And infinite beautiful memories</p>
          </div>

          <div className="text-xs text-gold font-mono flex items-center justify-center gap-1.5 bg-gold/5 py-2 rounded-xl border border-gold/10">
            <Calendar className="w-3.5 h-3.5" />
            Started April 26, 2024
          </div>
        </div>

        {/* Dynamic Countdown */}
        <div className="glass-card glow-border p-6 rounded-[28px] flex flex-col justify-between">
          <h3 className="text-sm font-mono text-gold uppercase tracking-wider">Upcoming Milestones</h3>

          <div className="space-y-4 my-2">
            <div className="flex items-center gap-4 bg-white/5 p-3 rounded-2xl border border-white/5">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-400 font-semibold border border-pink-500/10">
                🎂
              </div>
              <div>
                <p className="text-xs text-gray-400 font-mono uppercase">Anne's Birthday (Apr 26)</p>
                <p className="text-lg font-semibold text-white">
                  {getBirthdayCountdown()} days left
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white/5 p-3 rounded-2xl border border-white/5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-semibold border border-emerald-500/10">
                ✈️
              </div>
              <div>
                <p className="text-xs text-gray-400 font-mono uppercase">Next Meetup Reunion</p>
                <p className="text-lg font-semibold text-white">42 days left</p>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-gray-400 text-center font-mono">
            Every second counts until we meet.
          </p>
        </div>
      </div>

      {/* Mood Selector, Daily Question & Song row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Mood select board */}
        <div className="glass-card p-6 rounded-[28px] border border-white/10 space-y-4">
          <h3 className="text-sm font-mono text-gold uppercase tracking-wider flex items-center gap-2">
            <Smile className="w-4 h-4" />
            Relationship Moods
          </h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-3.5 rounded-2xl border border-white/5">
                <p className="text-[10px] font-mono text-gray-400 uppercase">Hamza's Mood</p>
                <p className="text-md font-semibold text-gold mt-1">{currentMood.hamza}</p>
              </div>
              <div className="bg-white/5 p-3.5 rounded-2xl border border-white/5">
                <p className="text-[10px] font-mono text-gray-400 uppercase">Anne's Mood</p>
                <p className="text-md font-semibold text-pink-soft mt-1">{currentMood.anne}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-400 mb-2 font-mono">Set your mood today, {currentUser}:</p>
              <div className="flex flex-wrap gap-2">
                {moodsList.map((m) => (
                  <button
                    key={m.text}
                    onClick={() => selectMood(m.text)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      currentMood[currentUser] === m.text
                        ? 'bg-gold text-dark-bg border-transparent'
                        : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
                    }`}
                  >
                    {m.text}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Daily Conversation Prompt (AI Powered) */}
        <div className="glass-card p-6 rounded-[28px] border border-white/10 flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-mono text-gold uppercase tracking-wider flex items-center gap-2">
              <MessageSquareHeart className="w-4 h-4 text-pink-500" />
              Daily Dialogue
            </h3>
            <span className="text-[10px] bg-gold/10 text-gold font-mono px-2 py-0.5 rounded border border-gold/15">
              AI Powered
            </span>
          </div>

          <div className="bg-white/5 p-4 rounded-2xl border border-white/5 italic font-serif text-gray-200 text-sm leading-relaxed relative min-h-[90px] flex items-center justify-center">
            {loadingPrompt ? (
              <div className="flex flex-col items-center gap-2">
                <div className="w-4 h-4 border-2 border-gold border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-mono text-gray-500">Dreaming of questions...</span>
              </div>
            ) : (
              `"${prompt}"`
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={fetchAIPrompt}
              disabled={loadingPrompt}
              className="flex-1 py-2.5 rounded-xl bg-gold/10 text-gold text-xs font-semibold font-mono uppercase tracking-wider border border-gold/20 hover:bg-gold/20 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
            >
              Ask Gemini another
            </button>
            <button
              onClick={() => onNavigate('chat')}
              className="px-3.5 rounded-xl bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-center border border-white/10 cursor-pointer"
              title="Answer in Chat"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Spotify inspired song widget */}
        <div className="glass-card p-6 rounded-[28px] border border-white/10 flex flex-col justify-between space-y-4 relative overflow-hidden group">
          <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-gold/5 rounded-full blur-xl group-hover:scale-125 transition-transform" />
          
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono text-gold uppercase tracking-wider flex items-center gap-2">
              <Music className="w-4 h-4" />
              Current Listening
            </h3>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 overflow-hidden relative shadow-md">
              <img
                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=150&auto=format&fit=crop&q=80"
                alt="Vinyl Cover"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-dark-bg/30 flex items-center justify-center">
                <Music className="w-5 h-5 text-white animate-spin" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">Adore You</p>
              <p className="text-xs text-gray-400 truncate">Harry Styles</p>
              <p className="text-[10px] text-gold font-mono mt-1">Dedicated by Hamza ❤️</p>
            </div>
          </div>

          {/* Animated custom visualizer soundwave */}
          <div className="flex items-center justify-center gap-[3px] h-6">
            <div className="w-[3px] bg-gold rounded-full animate-[pulse_1.2s_infinite] h-4" />
            <div className="w-[3px] bg-gold rounded-full animate-[pulse_0.8s_infinite] h-6" />
            <div className="w-[3px] bg-gold rounded-full animate-[pulse_1.5s_infinite] h-3" />
            <div className="w-[3px] bg-gold rounded-full animate-[pulse_1s_infinite] h-5" />
            <div className="w-[3px] bg-gold rounded-full animate-[pulse_1.3s_infinite] h-2" />
            <div className="w-[3px] bg-gold rounded-full animate-[pulse_0.9s_infinite] h-4" />
            <div className="w-[3px] bg-gold rounded-full animate-[pulse_1.4s_infinite] h-5" />
          </div>

          <button
            onClick={() => onNavigate('music')}
            className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-xs font-semibold rounded-xl text-gray-300 border border-white/10 transition-colors cursor-pointer"
          >
            Open Music Room
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Heart,
  MessageCircle,
  Image as ImageIcon,
  Clock,
  User,
  Mail,
  Gamepad2,
  Tv,
  ListTodo,
  BookOpen,
  LogOut,
  Moon,
  Settings,
  Bell,
  Palette,
  Globe,
  Check,
  Volume2,
  Flame,
  CloudRain,
  Coffee,
  Waves,
  ShieldCheck
} from 'lucide-react';
import { UserType } from './types';
import GalaxyBackground from './components/GalaxyBackground';
import LandingPage from './components/LandingPage';
import AuthScreen from './components/AuthScreen';
import DashboardView from './components/DashboardView';
import ChatView from './components/ChatView';
import MemoriesView from './components/MemoriesView';
import TimelineView from './components/TimelineView';
import AboutAnneView from './components/AboutAnneView';
import LoveLettersView from './components/LoveLettersView';
import GamesView from './components/GamesView';
import MusicMovieView from './components/MusicMovieView';
import BucketListView from './components/BucketListView';
import JournalView from './components/JournalView';
import AdminView from './components/AdminView';

type TabType =
  | 'dashboard'
  | 'chat'
  | 'memories'
  | 'timeline'
  | 'about_anne'
  | 'letters'
  | 'games'
  | 'media'
  | 'bucket'
  | 'journal'
  | 'admin';

export interface ThemeConfig {
  id: string;
  name: string;
  primary: string;
  accent: string;
  gradient: string;
  bgClass: string;
  cardClass: string;
  borderClass: string;
  glowClass: string;
  badgeClass: string;
}

export const THEME_CONFIGS: Record<string, ThemeConfig> = {
  galaxy: {
    id: 'galaxy',
    name: 'Galaxy',
    primary: '#D4AF37',
    accent: 'text-gold',
    gradient: 'from-gold to-gold-light',
    bgClass: 'bg-[#050505]',
    cardClass: 'bg-black/40 border-white/5',
    borderClass: 'border-gold/15',
    glowClass: 'shadow-gold/10',
    badgeClass: 'bg-gold/10 text-gold border-gold/20'
  },
  golden: {
    id: 'golden',
    name: 'Golden',
    primary: '#F59E0B',
    accent: 'text-amber-400',
    gradient: 'from-amber-500 to-amber-300',
    bgClass: 'bg-[#080602]',
    cardClass: 'bg-[#151005]/50 border-amber-500/10',
    borderClass: 'border-amber-500/20',
    glowClass: 'shadow-amber-500/10',
    badgeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
  },
  rosegold: {
    id: 'rosegold',
    name: 'Rose Gold',
    primary: '#FB7185',
    accent: 'text-rose-400',
    gradient: 'from-rose-400 to-pink-300',
    bgClass: 'bg-[#0c0507]',
    cardClass: 'bg-[#1c0c11]/50 border-rose-400/10',
    borderClass: 'border-rose-400/20',
    glowClass: 'shadow-rose-400/10',
    badgeClass: 'bg-rose-400/10 text-rose-400 border-rose-400/20'
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean',
    primary: '#0EA5E9',
    accent: 'text-sky-400',
    gradient: 'from-sky-400 to-teal-400',
    bgClass: 'bg-[#010610]',
    cardClass: 'bg-[#051325]/50 border-sky-400/10',
    borderClass: 'border-sky-400/20',
    glowClass: 'shadow-sky-400/10',
    badgeClass: 'bg-sky-400/10 text-sky-400 border-sky-400/20'
  },
  cherry: {
    id: 'cherry',
    name: 'Cherry Blossom',
    primary: '#EC4899',
    accent: 'text-pink-400',
    gradient: 'from-pink-400 to-rose-300',
    bgClass: 'bg-[#0c0205]',
    cardClass: 'bg-[#200511]/50 border-pink-400/10',
    borderClass: 'border-pink-400/20',
    glowClass: 'shadow-pink-400/10',
    badgeClass: 'bg-pink-400/10 text-pink-400 border-pink-400/20'
  },
  christmas: {
    id: 'christmas',
    name: 'Christmas',
    primary: '#EF4444',
    accent: 'text-red-400',
    gradient: 'from-red-500 to-emerald-500',
    bgClass: 'bg-[#020a04]',
    cardClass: 'bg-[#180406]/50 border-red-500/10',
    borderClass: 'border-red-500/20',
    glowClass: 'shadow-red-500/10',
    badgeClass: 'bg-red-500/10 text-red-400 border-red-500/20'
  },
  birthday: {
    id: 'birthday',
    name: 'Birthday',
    primary: '#A855F7',
    accent: 'text-purple-400',
    gradient: 'from-purple-400 to-pink-500',
    bgClass: 'bg-[#08010c]',
    cardClass: 'bg-[#180325]/50 border-purple-400/10',
    borderClass: 'border-purple-400/20',
    glowClass: 'shadow-purple-400/10',
    badgeClass: 'bg-purple-400/10 text-purple-400 border-purple-400/20'
  },
  minimal: {
    id: 'minimal',
    name: 'Minimal',
    primary: '#FFFFFF',
    accent: 'text-gray-300',
    gradient: 'from-white to-gray-400',
    bgClass: 'bg-[#040404]',
    cardClass: 'bg-[#111]/80 border-white/10',
    borderClass: 'border-white/20',
    glowClass: 'shadow-white/5',
    badgeClass: 'bg-white/10 text-white border-white/20'
  },
  dark: {
    id: 'dark',
    name: 'Dark',
    primary: '#6366F1',
    accent: 'text-indigo-400',
    gradient: 'from-indigo-500 to-blue-500',
    bgClass: 'bg-[#010102]',
    cardClass: 'bg-[#090915]/50 border-indigo-500/10',
    borderClass: 'border-indigo-500/20',
    glowClass: 'shadow-indigo-500/10',
    badgeClass: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
  },
};

export interface ToastNotification {
  id: string;
  text: string;
  senderName?: string;
  type?: 'heart' | 'letter' | 'scrapbook' | 'greeting' | 'general';
}

export default function App() {
  const [showLandingPage, setShowLandingPage] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserType>('hamza');
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [birthdayMode, setBirthdayMode] = useState(false);

  // Settings modal
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // Theme states
  const [currentTheme, setCurrentTheme] = useState<string>(() => {
    return localStorage.getItem('our_universe_theme') || 'galaxy';
  });

  // WebSocket global states
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [hamzaOnline, setHamzaOnline] = useState(false);
  const [anneOnline, setAnneOnline] = useState(false);

  // Custom Toast Notifications
  const [notifications, setNotifications] = useState<ToastNotification[]>([]);

  // Global ambient sound synthesizer states
  const [ambientVolume, setAmbientVolume] = useState<{ [key: string]: number }>({
    fireplace: 0,
    rain: 0,
    cafe: 0,
    ocean: 0,
  });
  const audioElementsRef = useRef<{ [key: string]: any }>({});

  // Clean up ambient audio on global unmount
  useEffect(() => {
    return () => {
      Object.values(audioElementsRef.current).forEach((audio: any) => {
        try {
          if (audio.source) audio.source.stop();
          if (audio.context) audio.context.close();
        } catch (e) {
          console.error('Failed to close global ambient audio context on unmount:', e);
        }
      });
    };
  }, []);

  const handleAmbientSlider = (type: string, value: number) => {
    setAmbientVolume((prev) => ({ ...prev, [type]: value }));

    try {
      if (!audioElementsRef.current[type]) {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const bufferSize = audioContext.sampleRate * 2;
        const noiseBuffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 3.5;
        }

        const noiseSource = audioContext.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        noiseSource.loop = true;

        const filter = audioContext.createBiquadFilter();
        if (type === 'rain') {
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(800, audioContext.currentTime);
        } else if (type === 'fireplace') {
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(400, audioContext.currentTime);
        } else if (type === 'cafe') {
          filter.type = 'peaking';
          filter.frequency.setValueAtTime(1200, audioContext.currentTime);
        } else {
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(300, audioContext.currentTime);
          
          const modulator = audioContext.createOscillator();
          modulator.frequency.setValueAtTime(0.08, audioContext.currentTime);
          const modulatorGain = audioContext.createGain();
          modulatorGain.gain.setValueAtTime(100, audioContext.currentTime);
          
          modulator.connect(modulatorGain);
          modulatorGain.connect(filter.frequency);
          modulator.start();
        }

        const gainNode = audioContext.createGain();
        gainNode.gain.setValueAtTime(value / 100, audioContext.currentTime);

        noiseSource.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioContext.destination);
        noiseSource.start();

        audioElementsRef.current[type] = { gainNode, context: audioContext, source: noiseSource };
      } else {
        const item = audioElementsRef.current[type];
        if (item && item.gainNode) {
          item.gainNode.gain.setValueAtTime(value / 100, item.context.currentTime);
        }
      }
    } catch (e) {
      console.error('Global audio synthesizer setup failed:', e);
    }
  };

  // Sound effect synthesizer (uses Web Audio API for offline compatibility)
  const playAlertSound = (type: string) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'heart') {
        // Soft romantic dual-tone chime
        osc.frequency.setValueAtTime(349.23, audioCtx.currentTime); // F4
        osc.frequency.exponentialRampToValueAtTime(523.25, audioCtx.currentTime + 0.15); // C5
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      } else if (type === 'letter') {
        // Classic mailbox harp chime
        osc.frequency.setValueAtTime(261.63, audioCtx.currentTime); // C4
        osc.frequency.setValueAtTime(329.63, audioCtx.currentTime + 0.08); // E4
        osc.frequency.setValueAtTime(392.00, audioCtx.currentTime + 0.16); // G4
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime + 0.24); // C5
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.6);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.6);
      } else {
        // High-end gentle pop chime
        osc.frequency.setValueAtTime(440, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.25);
      }
    } catch (e) {
      console.error('Audio chime failed:', e);
    }
  };

  const addNotification = (text: string, senderName?: string, type: ToastNotification['type'] = 'general') => {
    const id = Date.now().toString() + Math.random();
    setNotifications((prev) => [...prev, { id, text, senderName, type }]);
    playAlertSound(type);

    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 4500);
  };

  // Verify auth session from local storage on mount
  useEffect(() => {
    const session = localStorage.getItem('our_universe_session');
    if (session) {
      const { user, expiry } = JSON.parse(session);
      if (new Date().getTime() < expiry) {
        setCurrentUser(user);
        setIsLoggedIn(true);
      } else {
        localStorage.removeItem('our_universe_session');
      }
    }
  }, []);

  // Set up real-time WebSockets synchronization
  useEffect(() => {
    if (!isLoggedIn) return;

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}`;
    const socket = new WebSocket(wsUrl);

    socket.addEventListener('open', () => {
      socket.send(JSON.stringify({ type: 'join', username: currentUser }));
    });

    socket.addEventListener('message', (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'presence') {
          setHamzaOnline(data.hamzaOnline);
          setAnneOnline(data.anneOnline);
        } else if (data.type === 'theme_change') {
          if (data.theme && THEME_CONFIGS[data.theme]) {
            setCurrentTheme(data.theme);
            localStorage.setItem('our_universe_theme', data.theme);
            addNotification(`Theme synchronized to ${THEME_CONFIGS[data.theme].name} 🎨`, 'Universe Hub', 'general');
          }
        } else if (data.type === 'nudge') {
          const senderLabel = data.sender === 'hamza' ? 'Hamza' : 'Anne';
          addNotification('I miss you ❤️', senderLabel, 'heart');
        } else if (data.type === 'letter_created') {
          addNotification('You received a new letter.', 'Love Mailbox', 'letter');
        } else if (data.type === 'memory_created') {
          const author = data.sender === 'hamza' ? 'Hamza' : 'Anne';
          addNotification(`${author} updated her memory book.`, 'Scrapbook', 'scrapbook');
        } else if (data.type === 'chat_msg') {
          // If receiving a chat message and currently not on chat tab
          if (activeTab !== 'chat' && data.sender !== currentUser) {
            const senderLabel = data.sender === 'hamza' ? 'Hamza' : 'Anne';
            addNotification(data.text, senderLabel, 'general');
          }
        }
      } catch (err) {
        console.error('Error handling WebSocket message in client:', err);
      }
    });

    setWs(socket);

    return () => {
      socket.close();
    };
  }, [isLoggedIn, currentUser, activeTab]);

  // Alert triggers for test button preview
  const triggerSampleAlert = (type: string) => {
    if (type === 'heart') {
      addNotification('I miss you ❤️', currentUser === 'hamza' ? 'Anne' : 'Hamza', 'heart');
    } else if (type === 'letter') {
      addNotification('You received a new letter.', 'Love Mailbox', 'letter');
    } else if (type === 'scrapbook') {
      addNotification(`${currentUser === 'hamza' ? 'Anne' : 'Hamza'} updated her memory book.`, 'Scrapbook', 'scrapbook');
    } else if (type === 'greeting') {
      addNotification('Good Morning ☀️', 'Universe Hub', 'greeting');
    }
  };

  const handleLoginSuccess = (user: UserType) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    // Set 7-day session duration
    const sessionExpiry = new Date().getTime() + 7 * 24 * 60 * 60 * 1000;
    localStorage.setItem(
      'our_universe_session',
      JSON.stringify({ user, expiry: sessionExpiry })
    );

    // Dynamic initial greeting toast
    setTimeout(() => {
      addNotification('Good Morning ☀️', 'Universe Hub', 'greeting');
    }, 1500);
  };

  const handleLogout = () => {
    localStorage.removeItem('our_universe_session');
    setIsLoggedIn(false);
  };

  const changeTheme = (themeId: string) => {
    if (!THEME_CONFIGS[themeId]) return;
    setCurrentTheme(themeId);
    localStorage.setItem('our_universe_theme', themeId);

    // Sync theme live over WS
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'theme_change', theme: themeId }));
    }
  };

  const handleNudge = () => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'nudge', sender: currentUser }));
      addNotification('Heart sent! ❤️', 'Orbit', 'heart');
    }
  };

  const currentThemeConfig = THEME_CONFIGS[currentTheme] || THEME_CONFIGS.galaxy;

  // Nav menu schema
  const navItems = [
    { id: 'dashboard', label: 'Cosmos', icon: Moon },
    { id: 'chat', label: 'Chat & Audio', icon: MessageCircle },
    { id: 'memories', label: 'Scrapbook', icon: ImageIcon },
    { id: 'timeline', label: 'Timeline', icon: Clock },
    { id: 'about_anne', label: 'About Us', icon: User },
    { id: 'letters', label: 'Letters', icon: Mail },
    { id: 'games', label: 'Arcade', icon: Gamepad2 },
    { id: 'media', label: 'Media Lounge', icon: Tv },
    { id: 'bucket', label: 'Bucket List', icon: ListTodo },
    { id: 'journal', label: 'Journal', icon: BookOpen },
    { id: 'admin', label: 'Admin Hub', icon: ShieldCheck },
  ];

  return (
    <div className={`relative min-h-screen text-white select-none antialiased overflow-x-hidden font-sans transition-colors duration-700 ${currentThemeConfig.bgClass}`}>
      
      {/* 1. Star field cosmic canvas */}
      <GalaxyBackground currentTheme={currentTheme} />

      {/* Floating Animated Toast Stack */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3.5 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {notifications.map((notif) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: 80, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className={`pointer-events-auto w-full glass-card border rounded-[22px] p-4 flex items-start gap-3.5 shadow-2xl relative overflow-hidden backdrop-blur-xl ${currentThemeConfig.cardClass} ${currentThemeConfig.borderClass}`}
              style={{
                boxShadow: `0 20px 45px -10px rgba(0,0,0,0.7), 0 0 15px rgba(${notif.type === 'heart' ? '251,113,133,0.15' : '212,175,55,0.08'})`
              }}
            >
              {/* Highlight accent bar */}
              <div className={`absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b ${currentThemeConfig.gradient}`} />

              <div className={`w-9 h-9 rounded-full flex items-center justify-center border flex-shrink-0 ${currentThemeConfig.badgeClass}`}>
                {notif.type === 'heart' && <Heart className="w-4.5 h-4.5 fill-current text-rose-400" />}
                {notif.type === 'letter' && <Mail className="w-4.5 h-4.5 text-sky-400" />}
                {notif.type === 'scrapbook' && <ImageIcon className="w-4.5 h-4.5 text-emerald-400" />}
                {notif.type === 'greeting' && <Sparkles className="w-4.5 h-4.5 text-amber-400" />}
                {notif.type === 'general' && <Bell className="w-4.5 h-4.5 text-gold-light" />}
              </div>

              <div className="flex-1 min-w-0">
                {notif.senderName && (
                  <p className="text-[10px] font-mono uppercase tracking-widest text-gold font-semibold mb-0.5">
                    {notif.senderName}
                  </p>
                )}
                <p className="text-xs text-white leading-relaxed font-medium">
                  {notif.text}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {showLandingPage ? (
          /* Dynamic Golden Galaxy Landing Page */
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-30 min-h-screen"
          >
            <LandingPage onEnterUniverse={() => setShowLandingPage(false)} />
          </motion.div>
        ) : !isLoggedIn ? (
          /* Authentication Screen Layer */
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-20 min-h-screen flex items-center justify-center p-4"
          >
            <AuthScreen onLogin={handleLoginSuccess} />
          </motion.div>
        ) : (
          /* Fully Logged In Dashboard Frame */
          <motion.div
            key="portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 min-h-screen flex flex-col md:flex-row"
          >
            {/* Sidebar Navigation Panel (Desktop) */}
            <aside className="hidden md:flex flex-col w-72 bg-black/40 border-r border-white/5 backdrop-blur-md p-6 justify-between flex-shrink-0">
              <div className="space-y-8">
                {/* Brand title */}
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${currentThemeConfig.gradient} flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]`}>
                    <Sparkles className="w-5 h-5 text-dark-bg" />
                  </div>
                  <div>
                    <h1 className="font-display font-black text-lg tracking-wider text-white">Our Universe</h1>
                    <p className={`text-[10px] font-mono uppercase tracking-widest ${currentThemeConfig.accent}`}>
                      Hamza × Anne
                    </p>
                  </div>
                </div>

                {/* Nav tabs mapping */}
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id as TabType)}
                        className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                          isActive
                            ? `bg-gradient-to-r ${currentThemeConfig.gradient} text-dark-bg shadow-lg ${currentThemeConfig.glowClass} scale-[1.02]`
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <item.icon className={`w-4 h-4 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.5px]'}`} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom active user profile with Settings & Logout */}
              <div className="border-t border-white/5 pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-display font-bold text-gold capitalize shadow-inner">
                      {currentUser[0]}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white capitalize">{currentUser}</p>
                      <p className="text-[9px] font-mono text-emerald-400">● Orbit active</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Settings Trigger */}
                    <button
                      onClick={() => setShowSettingsModal(true)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer border border-white/5"
                      title="Universe Customizations"
                    >
                      <Settings className="w-4 h-4" />
                    </button>

                    {/* Logout */}
                    <button
                      onClick={handleLogout}
                      className="p-2 rounded-xl bg-white/5 hover:bg-red-500/10 hover:text-red-400 text-gray-500 transition-colors cursor-pointer border border-white/5"
                      title="Close Orbit Session"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Mobile Header bar */}
            <header className="flex md:hidden items-center justify-between px-6 py-4 bg-black/40 border-b border-white/5 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold" />
                <h1 className="font-display font-black text-sm tracking-widest uppercase text-white">Our Universe</h1>
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-xs capitalize font-mono ${currentThemeConfig.accent}`}>{currentUser}</span>
                
                <button
                  onClick={() => setShowSettingsModal(true)}
                  className="p-1.5 rounded-lg bg-white/5 text-gray-400 border border-white/5"
                >
                  <Settings className="w-3.5 h-3.5" />
                </button>
                
                <button
                  onClick={handleLogout}
                  className="p-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-red-400 transition-colors cursor-pointer border border-white/5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </header>

            {/* Main Stage View Area */}
            <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                  {activeTab === 'dashboard' && (
                    <DashboardView
                      currentUser={currentUser}
                      onNavigate={(tab) => setActiveTab(tab as any)}
                      birthdayMode={birthdayMode}
                      toggleBirthdayMode={() => setBirthdayMode(!birthdayMode)}
                    />
                  )}
                  {activeTab === 'chat' && (
                    <ChatView 
                      currentUser={currentUser} 
                      ws={ws} 
                      hamzaOnline={hamzaOnline} 
                      anneOnline={anneOnline}
                      currentTheme={currentTheme}
                    />
                  )}
                  {activeTab === 'memories' && <MemoriesView currentUser={currentUser} />}
                  {activeTab === 'timeline' && <TimelineView />}
                  {activeTab === 'about_anne' && <AboutAnneView currentUser={currentUser} />}
                  {activeTab === 'letters' && <LoveLettersView currentUser={currentUser} />}
                  {activeTab === 'games' && <GamesView currentUser={currentUser} />}
                  {activeTab === 'media' && <MusicMovieView currentUser={currentUser} />}
                  {activeTab === 'bucket' && <BucketListView currentUser={currentUser} />}
                  {activeTab === 'journal' && <JournalView currentUser={currentUser} />}
                  {activeTab === 'admin' && <AdminView currentUser={currentUser} />}
                </motion.div>
              </AnimatePresence>
            </main>

            {/* Bottom Menu Navigation dock (Mobile) */}
            <nav className="flex md:hidden overflow-x-auto gap-1 p-3 bg-black/60 border-t border-white/5 backdrop-blur-lg fixed bottom-0 left-0 right-0 z-30 justify-between scrollbar-none shadow-2xl">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as TabType)}
                    className={`flex flex-col items-center justify-center gap-1.5 px-3 py-2 rounded-xl min-w-[65px] transition-all cursor-pointer ${
                      isActive ? currentThemeConfig.accent : 'text-gray-500'
                    }`}
                  >
                    <item.icon className={`w-4 h-4 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.5px]'}`} />
                    <span className="text-[8px] font-mono tracking-tighter">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Simple spacer so bottom dock doesn't overlay bottom content on mobile */}
            <div className="block md:hidden h-20" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Glassmorphic Settings Panel / Modal */}
      <AnimatePresence>
        {showSettingsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettingsModal(false)}
              className="absolute inset-0 bg-black/80"
            />

            {/* Content box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative z-10 w-full max-w-lg glass-card border rounded-[32px] p-6 md:p-8 backdrop-blur-2xl shadow-3xl bg-neutral-900/90 border-white/10"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                <div>
                  <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
                    <Settings className="w-5 h-5 text-gold" />
                    Universe Settings
                  </h3>
                  <p className="text-xs text-gray-400">Customize Hamza & Anne's digital universe</p>
                </div>
                <button
                  onClick={() => setShowSettingsModal(false)}
                  className="p-2 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white text-sm"
                >
                  ✕
                </button>
              </div>

              {/* Settings Body */}
              <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
                
                {/* Section 1: Themes list (9 requested) */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase text-gold tracking-widest flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5" />
                    Galaxy Themes ({Object.keys(THEME_CONFIGS).length})
                  </h4>
                  <p className="text-[11px] text-gray-400">Selecting a theme will synchronize it across both devices live!</p>
                  
                  <div className="grid grid-cols-3 gap-2.5">
                    {Object.values(THEME_CONFIGS).map((theme) => {
                      const isSelected = currentTheme === theme.id;
                      return (
                        <button
                          key={theme.id}
                          onClick={() => changeTheme(theme.id)}
                          className={`p-3 rounded-2xl flex flex-col items-center justify-center border text-center transition-all cursor-pointer relative ${
                            isSelected
                              ? 'bg-white/5 border-gold/40 text-white shadow-xl shadow-gold/5'
                              : 'bg-white/5 hover:bg-white/10 border-white/5 text-gray-400 hover:text-gray-200'
                          }`}
                        >
                          {/* Colored Swatch circle */}
                          <div className={`w-6 h-6 rounded-full bg-gradient-to-tr ${theme.gradient} mb-2 flex items-center justify-center`}>
                            {isSelected && <Check className="w-3.5 h-3.5 text-black stroke-[3px]" />}
                          </div>
                          <span className="text-[10px] font-semibold tracking-wide whitespace-nowrap">{theme.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Section: Ambient Sounds Mixer */}
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <h4 className="text-xs font-mono uppercase text-gold tracking-widest flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5" />
                    Sensory Ambient Sound Mixer
                  </h4>
                  <p className="text-[11px] text-gray-400">
                    Mix soothing background frequencies that persist as you navigate through our universe:
                  </p>
                  
                  <div className="space-y-3.5 bg-white/5 p-4 rounded-2xl border border-white/5">
                    {/* Fireplace */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="flex items-center gap-1.5 text-gray-300">
                          <Flame className="w-3.5 h-3.5 text-orange-400" />
                          Fireplace Crackle
                        </span>
                        <span className="font-mono text-gray-500">{ambientVolume.fireplace}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={ambientVolume.fireplace}
                        onChange={(e) => handleAmbientSlider('fireplace', parseInt(e.target.value))}
                        className="w-full accent-gold h-1 bg-white/10 rounded-lg cursor-pointer"
                      />
                    </div>

                    {/* Rain */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="flex items-center gap-1.5 text-gray-300">
                          <CloudRain className="w-3.5 h-3.5 text-blue-400" />
                          Heavy Rain
                        </span>
                        <span className="font-mono text-gray-500">{ambientVolume.rain}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={ambientVolume.rain}
                        onChange={(e) => handleAmbientSlider('rain', parseInt(e.target.value))}
                        className="w-full accent-gold h-1 bg-white/10 rounded-lg cursor-pointer"
                      />
                    </div>

                    {/* Cafe */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="flex items-center gap-1.5 text-gray-300">
                          <Coffee className="w-3.5 h-3.5 text-amber-600" />
                          Quiet Cafe
                        </span>
                        <span className="font-mono text-gray-500">{ambientVolume.cafe}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={ambientVolume.cafe}
                        onChange={(e) => handleAmbientSlider('cafe', parseInt(e.target.value))}
                        className="w-full accent-gold h-1 bg-white/10 rounded-lg cursor-pointer"
                      />
                    </div>

                    {/* Ocean */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="flex items-center gap-1.5 text-gray-300">
                          <Waves className="w-3.5 h-3.5 text-teal-400" />
                          Ocean Waves
                        </span>
                        <span className="font-mono text-gray-500">{ambientVolume.ocean}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={ambientVolume.ocean}
                        onChange={(e) => handleAmbientSlider('ocean', parseInt(e.target.value))}
                        className="w-full accent-gold h-1 bg-white/10 rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Swap active testing partner role */}
                <div className="space-y-3 pt-3 border-t border-white/5">
                  <h4 className="text-xs font-mono uppercase text-gold tracking-widest flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5" />
                    Orbiter Test Identity
                  </h4>
                  <p className="text-[11px] text-gray-400">Switch roles instantly to preview or test the arcade and chat from either screen.</p>
                  
                  <div className="flex gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/5">
                    <button
                      onClick={() => {
                        setCurrentUser('hamza');
                        addNotification('Swapped role to Hamza (Nigeria) 🇳🇬', 'System', 'general');
                      }}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                        currentUser === 'hamza'
                          ? `bg-gradient-to-r ${currentThemeConfig.gradient} text-dark-bg font-bold`
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      Hamza (Nigeria)
                    </button>
                    <button
                      onClick={() => {
                        setCurrentUser('anne');
                        addNotification('Swapped role to Anne (Philippines) 🇵🇭', 'System', 'general');
                      }}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                        currentUser === 'anne'
                          ? `bg-gradient-to-r ${currentThemeConfig.gradient} text-dark-bg font-bold`
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      Anne (Philippines)
                    </button>
                  </div>
                </div>

                {/* Section 3: Animated notification test bench */}
                <div className="space-y-3 pt-3 border-t border-white/5">
                  <h4 className="text-xs font-mono uppercase text-gold tracking-widest flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5" />
                    Interactive Notification Test Bench
                  </h4>
                  <p className="text-[11px] text-gray-400">Trigger premium custom-designed slide-in alerts immediately to experience their sound and motion:</p>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => triggerSampleAlert('heart')}
                      className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-semibold text-gray-300 hover:text-white border border-white/5 cursor-pointer text-left flex items-center justify-between"
                    >
                      <span>I Miss You Alert</span>
                      <span className="text-rose-400 font-bold">❤️</span>
                    </button>
                    <button
                      onClick={() => triggerSampleAlert('letter')}
                      className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-semibold text-gray-300 hover:text-white border border-white/5 cursor-pointer text-left flex items-center justify-between"
                    >
                      <span>New Letter Mail</span>
                      <span>✉️</span>
                    </button>
                    <button
                      onClick={() => triggerSampleAlert('scrapbook')}
                      className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-semibold text-gray-300 hover:text-white border border-white/5 cursor-pointer text-left flex items-center justify-between"
                    >
                      <span>Scrapbook Update</span>
                      <span>📸</span>
                    </button>
                    <button
                      onClick={() => triggerSampleAlert('greeting')}
                      className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-semibold text-gray-300 hover:text-white border border-white/5 cursor-pointer text-left flex items-center justify-between"
                    >
                      <span>Good Morning Alert</span>
                      <span>☀️</span>
                    </button>
                  </div>
                </div>

                {/* Real-time sync heart bump */}
                <div className="pt-3 border-t border-white/5 flex gap-3">
                  <button
                    onClick={handleNudge}
                    className="w-full py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-2xl text-xs font-bold font-mono tracking-wider uppercase hover:shadow-lg hover:shadow-red-500/20 active:scale-95 transition-all"
                  >
                    Send Sweet Heart Nudge ❤️
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

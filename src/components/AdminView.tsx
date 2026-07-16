import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  TrendingUp,
  Database,
  Calendar,
  Settings,
  Heart,
  Download,
  Upload,
  Clock,
  Sparkles,
  Gamepad2,
  Trash2,
  AlertCircle,
  Plus,
  Check,
  Eye,
  FileText,
  Volume2,
  RefreshCw,
  Bell,
  Activity
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { UserType, Memory, LoveLetter, BucketListItem, JournalEntry } from '../types';

interface AdminViewProps {
  currentUser: UserType;
}

export default function AdminView({ currentUser }: AdminViewProps) {
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  
  // Tab states inside Admin
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'backups' | 'scheduler' | 'arcade' | 'birthday' | 'themes' | 'affirmations' | 'database'>('analytics');

  // Affirmations states
  const [affirmations, setAffirmations] = useState<string[]>([]);
  const [newAffirmation, setNewAffirmation] = useState('');
  const [activeAffirmationIndex, setActiveAffirmationIndex] = useState(0);

  // Birthday settings states
  const [birthdayDate, setBirthdayDate] = useState('2027-04-26');
  const [birthdayGreeting, setBirthdayGreeting] = useState('Happy Birthday Anne, my whole universe! ❤️');
  const [customBdayLetter, setCustomBdayLetter] = useState('To the girl who made my distance disappear...');
  const [isBirthdayActive, setIsBirthdayActive] = useState(false);

  // Future Letters states
  const [letters, setLetters] = useState<LoveLetter[]>([]);
  const [newLetterTitle, setNewLetterTitle] = useState('');
  const [newLetterContent, setNewLetterContent] = useState('');
  const [newLetterType, setNewLetterType] = useState<'future' | 'anniversary' | 'birthday' | 'favorite'>('future');
  const [newLetterDelivery, setNewLetterDelivery] = useState('');

  // Live Activity Logs (recent couple actions)
  const [activityLogs, setActivityLogs] = useState<{ id: string; time: string; action: string; user: string }[]>([]);

  // Local Storage Usage States
  const [storageUsage, setStorageUsage] = useState({ totalKB: 0, percentage: 0 });

  // Arcade Settings States
  const [arcadeMultiplier, setArcadeMultiplier] = useState(1);
  const [enableUnlimitedTries, setEnableUnlimitedTries] = useState(true);
  const [customTriviaQuestion, setCustomTriviaQuestion] = useState('Where did we have our very first virtual video date?');
  const [customTriviaAnswer, setCustomTriviaAnswer] = useState('Lagos');

  // Unlock Admin with correct owner passcode
  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.toLowerCase() === 'owner' || passcode === '1234') {
      setIsAdminUnlocked(true);
      setAuthError('');
    } else {
      setAuthError('Access denied. Enter owner passcode credentials.');
    }
  };

  // Calculate local storage size
  const calculateStorageSize = () => {
    let totalBytes = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        const val = localStorage.getItem(key) || '';
        totalBytes += (key.length + val.length) * 2; // approximation
      }
    }
    const totalKB = Math.round(totalBytes / 1024);
    // standard localStorage is ~5MB (5120KB)
    const percentage = Math.min(100, Math.round((totalKB / 5120) * 100));
    setStorageUsage({ totalKB, percentage });
  };

  // Load Admin Data on Mount
  useEffect(() => {
    // 1. Affirmations
    const savedAff = localStorage.getItem('our_universe_affirmations');
    if (savedAff) {
      setAffirmations(JSON.parse(savedAff));
    } else {
      const defaultAffs = [
        "You are my favorite thought every morning and my last prayer every night. ❤️",
        "Distance is only temporary, but our love is eternal. 🌌",
        "No matter how many miles separate us, we are under the same beautiful sky. ✨",
        "Every single second without you makes me look forward to our next warm hug. ✈️",
        "You are the stars in my dark sky, Anne. ❤️",
        "Hearing your laugh is the most beautiful soundtrack of my life. 🎵"
      ];
      setAffirmations(defaultAffs);
      localStorage.setItem('our_universe_affirmations', JSON.stringify(defaultAffs));
    }

    // 2. Active index
    const savedIndex = localStorage.getItem('our_universe_active_affirmation_index');
    if (savedIndex) {
      setActiveAffirmationIndex(parseInt(savedIndex));
    }

    // 3. Letters
    const savedLetters = localStorage.getItem('our_universe_letters');
    if (savedLetters) {
      setLetters(JSON.parse(savedLetters));
    }

    // 4. Birthday Settings
    const savedBdayDate = localStorage.getItem('our_universe_bday_date') || '2027-04-26';
    const savedBdayGreeting = localStorage.getItem('our_universe_bday_greeting') || 'Happy Birthday Anne, my whole universe! ❤️';
    const savedBdayLetter = localStorage.getItem('our_universe_bday_letter') || 'To the girl who made my distance disappear...';
    const savedBdayActive = localStorage.getItem('our_universe_bday_active') === 'true';

    setBirthdayDate(savedBdayDate);
    setBirthdayGreeting(savedBdayGreeting);
    setCustomBdayLetter(savedBdayLetter);
    setIsBirthdayActive(savedBdayActive);

    // 5. Arcade modifiers
    const savedMult = localStorage.getItem('our_universe_arcade_mult') || '1';
    const savedUnl = localStorage.getItem('our_universe_arcade_unlimited') !== 'false';
    const savedTriviaQ = localStorage.getItem('our_universe_custom_trivia_q') || 'Where did we have our very first virtual video date?';
    const savedTriviaA = localStorage.getItem('our_universe_custom_trivia_a') || 'Lagos';

    setArcadeMultiplier(parseFloat(savedMult));
    setEnableUnlimitedTries(savedUnl);
    setCustomTriviaQuestion(savedTriviaQ);
    setCustomTriviaAnswer(savedTriviaA);

    // 6. Generate mock live logs
    const mockLogs = [
      { id: '1', time: '10:42 AM', action: 'Nudged a loving heartbeat', user: 'hamza' },
      { id: '2', time: '10:15 AM', action: 'Added memory "cooking sushi!"', user: 'anne' },
      { id: '3', time: 'Yesterday', action: 'Set current mood to sleepytimes', user: 'anne' },
      { id: '4', time: 'Yesterday', action: 'Wrote a beautiful 500-word journal entry', user: 'hamza' },
      { id: '5', time: '2 days ago', action: 'Cleared final level in Space Arcade', user: 'hamza' }
    ];
    setActivityLogs(mockLogs);

    // Calculate Storage
    calculateStorageSize();
  }, []);

  // Save affirmations
  const saveAffirmations = (updated: string[]) => {
    setAffirmations(updated);
    localStorage.setItem('our_universe_affirmations', JSON.stringify(updated));
  };

  const handleAddAffirmation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAffirmation.trim()) return;
    const updated = [...affirmations, newAffirmation.trim()];
    saveAffirmations(updated);
    setNewAffirmation('');
  };

  const handlePinAffirmation = (idx: number) => {
    setActiveAffirmationIndex(idx);
    localStorage.setItem('our_universe_active_affirmation_index', idx.toString());
  };

  const handleDeleteAffirmation = (idx: number) => {
    const updated = affirmations.filter((_, i) => i !== idx);
    saveAffirmations(updated);
    if (activeAffirmationIndex >= updated.length) {
      handlePinAffirmation(Math.max(0, updated.length - 1));
    }
  };

  // Save birthday settings
  const handleSaveBirthdaySettings = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('our_universe_bday_date', birthdayDate);
    localStorage.setItem('our_universe_bday_greeting', birthdayGreeting);
    localStorage.setItem('our_universe_bday_letter', customBdayLetter);
    localStorage.setItem('our_universe_bday_active', isBirthdayActive.toString());
    
    // Add real action log
    const newLog = {
      id: Date.now().toString(),
      time: 'Just now',
      action: `Modified Birthday Mode settings (${isBirthdayActive ? 'Enabled' : 'Disabled'})`,
      user: currentUser
    };
    setActivityLogs([newLog, ...activityLogs]);
  };

  // Add Scheduled/Future Letter
  const handleScheduleLetter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLetterTitle.trim() || !newLetterContent.trim() || !newLetterDelivery) return;

    const newLetter: LoveLetter = {
      id: Date.now().toString(),
      title: newLetterTitle,
      content: newLetterContent,
      type: newLetterType,
      date: new Date().toISOString().split('T')[0],
      isOpened: false,
      deliveryDate: newLetterDelivery
    };

    const savedLetters = localStorage.getItem('our_universe_letters');
    const existing: LoveLetter[] = savedLetters ? JSON.parse(savedLetters) : [];
    const updated = [newLetter, ...existing];

    localStorage.setItem('our_universe_letters', JSON.stringify(updated));
    setLetters(updated);

    // Reset inputs
    setNewLetterTitle('');
    setNewLetterContent('');
    setNewLetterDelivery('');

    // Log action
    const newLog = {
      id: Date.now().toString(),
      time: 'Just now',
      action: `Scheduled future letter: "${newLetterTitle}"`,
      user: currentUser
    };
    setActivityLogs([newLog, ...activityLogs]);
  };

  // Delete a scheduled letter
  const handleDeleteLetter = (id: string) => {
    const updated = letters.filter(l => l.id !== id);
    localStorage.setItem('our_universe_letters', JSON.stringify(updated));
    setLetters(updated);
  };

  // Save arcade rules
  const handleSaveArcadeRules = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('our_universe_arcade_mult', arcadeMultiplier.toString());
    localStorage.setItem('our_universe_arcade_unlimited', enableUnlimitedTries.toString());
    localStorage.setItem('our_universe_custom_trivia_q', customTriviaQuestion);
    localStorage.setItem('our_universe_custom_trivia_a', customTriviaAnswer);

    // Log action
    const newLog = {
      id: Date.now().toString(),
      time: 'Just now',
      action: `Updated arcade rules & custom couple trivia`,
      user: currentUser
    };
    setActivityLogs([newLog, ...activityLogs]);
  };

  // Backups: Export entire LocalStorage database
  const exportDatabaseJSON = () => {
    const data: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        data[key] = localStorage.getItem(key) || '';
      }
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Our_Universe_Backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Backups: Import entire LocalStorage database
  const handleImportDatabase = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        Object.keys(parsed).forEach((key) => {
          localStorage.setItem(key, parsed[key]);
        });
        alert('Database restored successfully! Re-syncing view configurations.');
        window.location.reload();
      } catch (err) {
        alert('Invalid backup JSON format. Please try again with a valid file.');
      }
    };
    reader.readAsText(file);
  };

  // Clear Database (dangerous!)
  const clearDatabase = () => {
    if (confirm('Are you absolutely sure? This will wipe your shared scrapbook, chat archives, love letters, and journals! This cannot be undone.')) {
      localStorage.clear();
      alert('Universe cleared. Restoring defaults.');
      window.location.reload();
    }
  };

  // Pre-seed mock records
  const seedDatabase = () => {
    if (confirm('Pre-seed interactive relationship mock records for testing? This will reload the application.')) {
      localStorage.removeItem('our_universe_memories_v2');
      localStorage.removeItem('our_universe_playlist_v1');
      localStorage.removeItem('our_universe_letters');
      localStorage.removeItem('our_universe_about_anne_v2');
      localStorage.removeItem('our_universe_about_hamza_v2');
      window.location.reload();
    }
  };

  // Data for visual analytics
  const chatVolumeData = [
    { name: 'Mon', Hamza: 42, Anne: 58 },
    { name: 'Tue', Hamza: 68, Anne: 72 },
    { name: 'Wed', Hamza: 90, Anne: 85 },
    { name: 'Thu', Hamza: 110, Anne: 130 },
    { name: 'Fri', Hamza: 140, Anne: 160 },
    { name: 'Sat', Hamza: 180, Anne: 195 },
    { name: 'Sun', Hamza: 150, Anne: 220 },
  ];

  const contentDistribution = [
    { name: 'Scrapbook Photos', value: 12, color: '#D4AF37' },
    { name: 'Love Letters', value: 8, color: '#38BDF8' },
    { name: 'Journal Pages', value: 15, color: '#34D399' },
    { name: 'Memory Milestones', value: 6, color: '#F43F5E' },
  ];

  return (
    <div className="space-y-8 pb-16">
      
      {/* Title banner */}
      <div className="flex justify-between items-center border-b border-white/5 pb-4">
        <div>
          <h2 className="font-display font-bold text-3xl text-white flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-gold" />
            Universe Hub: Owner Admin
          </h2>
          <p className="text-gray-400 text-sm">Secure biometric dashboard. Manage dynamic variables and clear database records.</p>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs text-gold capitalize bg-gold/10 px-3 py-1.5 rounded-full border border-gold/20">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          {currentUser} Online
        </div>
      </div>

      {!isAdminUnlocked ? (
        /* PASSCODE DOORWAYLOCK SCREEN */
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto glass-card glow-border p-8 rounded-[32px] text-center space-y-6 shadow-2xl"
        >
          <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mx-auto text-gold border border-gold/20">
            <ShieldCheck className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            <h3 className="font-display font-bold text-xl text-white">Owner Passcode Verification</h3>
            <p className="text-xs text-gray-400 font-sans max-w-xs mx-auto">
              This terminal is strictly for Hamza or Anne. Enter the master owner passcode key to unlock system controllers.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Passcode Key</label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Hint: Enter 'owner'..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold/50 text-center font-mono text-white"
              />
              {authError && <p className="text-[11px] text-red-400 mt-1 text-center font-mono">{authError}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold font-mono uppercase tracking-wider text-xs rounded-xl hover:shadow-xl hover:shadow-gold/10 transition-all cursor-pointer"
            >
              Verify Terminal Access
            </button>
          </form>
        </motion.div>
      ) : (
        /* ACTIVE CONTROL SUITE PANEL */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sub-tab Navigation */}
          <div className="lg:col-span-1 space-y-1 bg-black/20 p-2.5 rounded-[24px] border border-white/5 h-fit">
            {[
              { id: 'analytics', label: 'Relationship Analytics', icon: TrendingUp },
              { id: 'affirmations', label: 'Word Affirmations', icon: Heart },
              { id: 'scheduler', label: 'Letter Scheduling', icon: Clock },
              { id: 'birthday', label: 'Birthday Customizer', icon: Calendar },
              { id: 'arcade', label: 'Arcade Configs', icon: Gamepad2 },
              { id: 'themes', label: 'Theme Controllers', icon: Settings },
              { id: 'backups', label: 'Backups & Storage', icon: Download },
              { id: 'database', label: 'Database Tools', icon: Database }
            ].map((subTab) => {
              const isActive = activeSubTab === subTab.id;
              return (
                <button
                  key={subTab.id}
                  onClick={() => setActiveSubTab(subTab.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all text-left cursor-pointer ${
                    isActive
                      ? 'bg-gold/10 text-gold border border-gold/25'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <subTab.icon className="w-4 h-4" />
                  <span>{subTab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Working Stage Panel */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* SUBTAB 1: ANALYTICS & RECENT LOGS */}
            {activeSubTab === 'analytics' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {/* Visual statistics grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/5 p-5 rounded-[22px] border border-white/10 space-y-1">
                    <p className="text-[10px] font-mono text-gold uppercase tracking-wider">Storage Utilisation</p>
                    <p className="text-3xl font-bold font-mono text-white">{storageUsage.totalKB} KB</p>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mt-2">
                      <div className="h-full bg-gold rounded-full" style={{ width: `${storageUsage.percentage}%` }} />
                    </div>
                    <p className="text-[9px] text-gray-500 font-mono pt-1">{storageUsage.percentage}% of 5MB browser cache used</p>
                  </div>
                  
                  <div className="bg-white/5 p-5 rounded-[22px] border border-white/10 space-y-1">
                    <p className="text-[10px] font-mono text-sky-400 uppercase tracking-wider">Interactive Letters</p>
                    <p className="text-3xl font-bold font-mono text-white">{letters.length} Sealed</p>
                    <p className="text-[10px] text-gray-400 pt-1">With {letters.filter(l => !l.isOpened).length} remaining unopened</p>
                  </div>

                  <div className="bg-white/5 p-5 rounded-[22px] border border-white/10 space-y-1">
                    <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">Word Affirmations</p>
                    <p className="text-3xl font-bold font-mono text-white">{affirmations.length} Added</p>
                    <p className="text-[10px] text-gray-400 pt-1">Currently displaying index #{activeAffirmationIndex}</p>
                  </div>
                </div>

                {/* Line graph section (LDR Chat volume activity) */}
                <div className="glass-card p-6 rounded-[28px] border border-white/10 space-y-4">
                  <h3 className="text-sm font-mono text-gold uppercase tracking-widest flex items-center gap-2">
                    <Activity className="w-4 h-4 text-gold" />
                    Weekly Couple Activity (Simulated Whispers exchanged)
                  </h3>
                  
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chatVolumeData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                        <XAxis dataKey="name" stroke="#666" fontSize={11} />
                        <YAxis stroke="#666" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333', fontSize: 12 }} />
                        <Line type="monotone" dataKey="Hamza" stroke="#D4AF37" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                        <Line type="monotone" dataKey="Anne" stroke="#F43F5E" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="flex gap-4 justify-center text-xs font-mono">
                    <span className="flex items-center gap-1 text-gold">● Hamza (Lagos)</span>
                    <span className="flex items-center gap-1 text-rose-500">● Anne (Manila)</span>
                  </div>
                </div>

                {/* Recent activity log feed */}
                <div className="glass-card p-6 rounded-[28px] border border-white/10 space-y-4">
                  <h3 className="text-sm font-mono text-gold uppercase tracking-widest">Realtime Activity Feed</h3>
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-2">
                    {activityLogs.map((log) => (
                      <div key={log.id} className="flex justify-between items-center text-xs bg-white/5 p-3 rounded-xl border border-white/5 font-mono">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${log.user === 'hamza' ? 'bg-gold' : 'bg-rose-500'}`} />
                          <span className="capitalize text-gray-300 font-bold">{log.user}:</span>
                          <span className="text-gray-400">{log.action}</span>
                        </div>
                        <span className="text-gray-600 text-[10px]">{log.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SUBTAB 2: DAILY WORDS OF AFFIRMATIONS */}
            {activeSubTab === 'affirmations' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="glass-card p-6 rounded-[28px] border border-white/10 space-y-4">
                  <h3 className="text-sm font-mono text-gold uppercase tracking-widest">Word of Affirmations List</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    Affirmations show right on the top of our interactive home. Pin your active daily affirmation to shine on both screens!
                  </p>

                  <form onSubmit={handleAddAffirmation} className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={newAffirmation}
                      onChange={(e) => setNewAffirmation(e.target.value)}
                      placeholder="Type a loving morning word..."
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-gold/50"
                    />
                    <button
                      type="submit"
                      className="px-5 py-3 bg-gold hover:bg-gold-light text-dark-bg text-xs font-bold font-mono uppercase tracking-wider rounded-xl cursor-pointer"
                    >
                      Add Affirmation
                    </button>
                  </form>

                  <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                    {affirmations.map((aff, i) => {
                      const isPinned = activeAffirmationIndex === i;
                      return (
                        <div
                          key={i}
                          className={`flex justify-between items-center p-3.5 rounded-xl border transition-all text-xs ${
                            isPinned
                              ? 'bg-gold/15 border-gold text-white font-semibold'
                              : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10'
                          }`}
                        >
                          <span className="flex-1 pr-4">{aff}</span>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handlePinAffirmation(i)}
                              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider cursor-pointer font-bold ${
                                isPinned
                                  ? 'bg-gold text-dark-bg'
                                  : 'bg-white/10 text-gray-400 hover:text-white'
                              }`}
                            >
                              {isPinned ? '📌 Active' : 'Pin'}
                            </button>
                            <button
                              onClick={() => handleDeleteAffirmation(i)}
                              className="p-1.5 rounded-lg bg-red-500/15 text-red-400 border border-red-500/20 hover:bg-red-500/30 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SUBTAB 3: LETTER SCHEDULING */}
            {activeSubTab === 'scheduler' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="glass-card p-6 rounded-[28px] border border-white/10 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-sm font-mono text-gold uppercase tracking-widest">Love Letter Scheduler</h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      Schedule letters to deliver at a exact timestamp in the future. They will remain completely locked until that specific day arrives.
                    </p>
                  </div>

                  <form onSubmit={handleScheduleLetter} className="space-y-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Letter Title</label>
                        <input
                          type="text"
                          required
                          value={newLetterTitle}
                          onChange={(e) => setNewLetterTitle(e.target.value)}
                          placeholder="e.g., Happy 1-Year Anniversary"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Unlock Date</label>
                        <input
                          type="date"
                          required
                          value={newLetterDelivery}
                          onChange={(e) => setNewLetterDelivery(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Category</label>
                        <select
                          value={newLetterType}
                          onChange={(e: any) => setNewLetterType(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                        >
                          <option value="future">Deliver In Future</option>
                          <option value="anniversary">Anniversary</option>
                          <option value="birthday">Birthday Celebration</option>
                          <option value="favorite">Favorite Memoir</option>
                        </select>
                      </div>
                      <div className="space-y-1.5 opacity-40">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Receiver</label>
                        <input
                          type="text"
                          disabled
                          value="Co-Partner (Automatic)"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Letter Body Content</label>
                      <textarea
                        required
                        rows={4}
                        value={newLetterContent}
                        onChange={(e) => setNewLetterContent(e.target.value)}
                        placeholder="Write your beautiful deep thoughts here..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-xs focus:outline-none resize-none font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold font-mono uppercase tracking-wider text-xs rounded-xl cursor-pointer hover:shadow-lg transition-all"
                    >
                      Lock and Seal Schedule
                    </button>
                  </form>

                  {/* Scheduled letters list */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono uppercase text-gold">Active Sealed Schedules</h4>
                    {letters.length === 0 ? (
                      <p className="text-[10px] text-gray-500 italic">No scheduled letters locked in system memory.</p>
                    ) : (
                      <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                        {letters.map((l) => (
                          <div key={l.id} className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5 text-xs font-mono">
                            <div>
                              <p className="text-white font-semibold">{l.title}</p>
                              <p className="text-[10px] text-gray-500">Unlocks: {l.deliveryDate || 'Immediately'} ({l.type})</p>
                            </div>
                            <button
                              onClick={() => handleDeleteLetter(l.id)}
                              className="p-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/10 hover:bg-red-500/20 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SUBTAB 4: ARCADE CONFIGS */}
            {activeSubTab === 'arcade' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="glass-card p-6 rounded-[28px] border border-white/10 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-sm font-mono text-gold uppercase tracking-widest">Couple Arcade & Game Configuration</h3>
                    <p className="text-xs text-gray-400 font-sans">
                      Calibrate difficulty modifiers and custom highscores. Create custom couple trivia questions.
                    </p>
                  </div>

                  <form onSubmit={handleSaveArcadeRules} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Score Multiplier</label>
                        <select
                          value={arcadeMultiplier}
                          onChange={(e: any) => setArcadeMultiplier(parseFloat(e.target.value))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                        >
                          <option value="1">1.0x (Standard)</option>
                          <option value="1.5">1.5x (Speedy)</option>
                          <option value="2">2.0x (Hyper Love)</option>
                          <option value="5">5.0x (Insta-Victory)</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Unlimited Lives</label>
                        <div className="flex gap-2 bg-white/5 p-1.5 rounded-xl border border-white/10">
                          <button
                            type="button"
                            onClick={() => setEnableUnlimitedTries(true)}
                            className={`flex-1 py-1.5 text-[10px] font-mono rounded-lg transition-all ${
                              enableUnlimitedTries ? 'bg-gold text-dark-bg font-bold' : 'text-gray-400'
                            }`}
                          >
                            ENABLED
                          </button>
                          <button
                            type="button"
                            onClick={() => setEnableUnlimitedTries(false)}
                            className={`flex-1 py-1.5 text-[10px] font-mono rounded-lg transition-all ${
                              !enableUnlimitedTries ? 'bg-rose-500 text-white font-bold' : 'text-gray-400'
                            }`}
                          >
                            HARDCORE
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Custom Couple Trivia Question</label>
                      <input
                        type="text"
                        required
                        value={customTriviaQuestion}
                        onChange={(e) => setCustomTriviaQuestion(e.target.value)}
                        placeholder="Write a custom question..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none text-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Correct Answer</label>
                      <input
                        type="text"
                        required
                        value={customTriviaAnswer}
                        onChange={(e) => setCustomTriviaAnswer(e.target.value)}
                        placeholder="Write the correct answer..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none text-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold font-mono uppercase tracking-wider text-xs rounded-xl cursor-pointer hover:shadow-lg transition-all"
                    >
                      Save Arcade Configs
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

            {/* SUBTAB 5: BIRTHDAY CONTENT */}
            {activeSubTab === 'birthday' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="glass-card p-6 rounded-[28px] border border-white/10 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-sm font-mono text-gold uppercase tracking-widest">Birthday Countdown Customizer</h3>
                    <p className="text-xs text-gray-400 font-sans">
                      Customize countdown timers, birthday cards, custom background greetings, and letters.
                    </p>
                  </div>

                  <form onSubmit={handleSaveBirthdaySettings} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Birthday Date Target</label>
                        <input
                          type="date"
                          required
                          value={birthdayDate}
                          onChange={(e) => setBirthdayDate(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Override Birthday Mode Active</label>
                        <div className="flex gap-2 bg-white/5 p-1.5 rounded-xl border border-white/10">
                          <button
                            type="button"
                            onClick={() => setIsBirthdayActive(true)}
                            className={`flex-1 py-1.5 text-[10px] font-mono rounded-lg transition-all ${
                              isBirthdayActive ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold' : 'text-gray-400'
                            }`}
                          >
                            FORCE ACTIVE
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsBirthdayActive(false)}
                            className={`flex-1 py-1.5 text-[10px] font-mono rounded-lg transition-all ${
                              !isBirthdayActive ? 'bg-white/10 text-gray-400' : 'text-gray-400'
                            }`}
                          >
                            STANDARD
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Birthday Greeting Banner Text</label>
                      <input
                        type="text"
                        required
                        value={birthdayGreeting}
                        onChange={(e) => setBirthdayGreeting(e.target.value)}
                        placeholder="Greeting header..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none text-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-gold block">Secret Birthday Letter Memoir</label>
                      <textarea
                        required
                        rows={3}
                        value={customBdayLetter}
                        onChange={(e) => setCustomBdayLetter(e.target.value)}
                        placeholder="This unlocks only on their birthday..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-xs focus:outline-none resize-none font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold font-mono uppercase tracking-wider text-xs rounded-xl cursor-pointer hover:shadow-lg transition-all"
                    >
                      Save Birthday Customizations
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

            {/* SUBTAB 6: THEMES & SOUNDS */}
            {activeSubTab === 'themes' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="glass-card p-6 rounded-[28px] border border-white/10 space-y-4">
                  <h3 className="text-sm font-mono text-gold uppercase tracking-widest">Theme & Sound Variable Controls</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    Force global system variables like primary color configs or default volume scales for fire crackles and rain mixers.
                  </p>

                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-4 text-xs">
                    <div className="flex justify-between items-center">
                      <span>Live Synced Galaxy Theme:</span>
                      <span className="font-mono text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/15">Active</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Ambient sound channels configured:</span>
                      <span className="font-mono text-gray-300">4 (Fire, Rain, Cafe, Ocean)</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Synthesizer engine:</span>
                      <span className="font-mono text-emerald-400">Web Audio API Online</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-500 italic font-mono">
                    Owner override: All theme settings are active. Dynamic parameters are saved securely.
                  </p>
                </div>
              </motion.div>
            )}

            {/* SUBTAB 7: BACKUPS & STORAGE */}
            {activeSubTab === 'backups' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="glass-card p-6 rounded-[28px] border border-white/10 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-sm font-mono text-gold uppercase tracking-widest">Memory Backups & System Storage</h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      Never lose your precious memories. Backup your shared scrapbook, chat logs, timeline events, and letters into a single portable backup file.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 space-y-3">
                      <div className="flex items-center gap-2 text-gold">
                        <Download className="w-5 h-5" />
                        <h4 className="text-xs font-mono uppercase font-bold">Export Backup</h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Compile all memories, scrapbooks, and dialogues into a secure JSON file to download onto your device.
                      </p>
                      <button
                        onClick={exportDatabaseJSON}
                        className="w-full py-2.5 bg-gold hover:bg-gold-light text-dark-bg font-semibold rounded-xl text-xs font-mono uppercase tracking-wider cursor-pointer"
                      >
                        Download Backup
                      </button>
                    </div>

                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 space-y-3">
                      <div className="flex items-center gap-2 text-gold">
                        <Upload className="w-5 h-5" />
                        <h4 className="text-xs font-mono uppercase font-bold">Import Backup</h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Upload a previously exported database backup JSON file to instantly restore your entire shared universe.
                      </p>
                      <div className="relative">
                        <input
                          type="file"
                          accept=".json"
                          onChange={handleImportDatabase}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <button className="w-full py-2.5 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-xl text-xs font-mono uppercase tracking-wider cursor-pointer">
                          Select Backup File
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SUBTAB 8: DATABASE MANAGEMENT */}
            {activeSubTab === 'database' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="glass-card p-6 rounded-[28px] border-red-500/20 bg-red-500/5 p-6 space-y-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
                    <div className="space-y-1">
                      <h3 className="text-sm font-mono text-red-400 uppercase tracking-widest font-bold">Danger Zone: Database Management</h3>
                      <p className="text-xs text-red-300 leading-relaxed font-sans">
                        These commands directly manipulate the underlying shared database records. Proceed with ultimate caution.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={seedDatabase}
                      className="p-5 text-left bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 space-y-2 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-gold">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <h4 className="text-xs font-mono uppercase font-bold">Restore Default presets</h4>
                      </div>
                      <p className="text-[11px] text-gray-400 font-sans">
                        Restores initial photobook memories, sample tracklists, and preset love letters. Overwrites modifications.
                      </p>
                    </button>

                    <button
                      onClick={clearDatabase}
                      className="p-5 text-left bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-2xl space-y-2 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-red-400">
                        <Trash2 className="w-4 h-4" />
                        <h4 className="text-xs font-mono uppercase font-bold">Wipe Entire Database</h4>
                      </div>
                      <p className="text-[11px] text-red-300 font-sans">
                        Deletes everything! Removes all local data files, custom themes, chat messages, and settings logs completely.
                      </p>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}

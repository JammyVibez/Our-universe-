import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send,
  Pin,
  Smile,
  Mic,
  Image as ImageIcon,
  Sparkles,
  Volume2,
  Flame,
  CloudRain,
  Coffee,
  Waves,
  CornerUpLeft,
  X,
  Play,
  Pause,
  Plus,
  Video,
  Check,
  CheckCheck,
  Paperclip,
  Trash2,
  Search,
  Heart,
  Edit2,
  Zap
} from 'lucide-react';
import { ChatMessage, UserType } from '../types';
import { THEME_CONFIGS } from '../App';

interface ChatViewProps {
  currentUser: UserType;
  ws: WebSocket | null;
  hamzaOnline: boolean;
  anneOnline: boolean;
  currentTheme: string;
}

// Pre-configured list of sweet couple relationship GIFs
const PRESET_GIFS = [
  { name: 'Warm Hug', url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3Y1b2xkcW1rN2N4a2t2dW9uNTExMWZna2U3ZXZmdzh3cjcxajlrcSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/MDJ9Ibhswm50hKA7O5/giphy.gif' },
  { name: 'Blowing Kiss', url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3N5YmI1dzF6dnVvczRyNDB5bmtzajU0Mmp3OG9rNDY1czcxbzh5eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/vFKqn638Lys24/giphy.gif' },
  { name: 'Cuddle Cats', url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdnA2OTN5Nzg1NHVtc3AwN2twdjkyajA4cTVuMXZ2ODV0MnY5cWVzeCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/149EV8gVOP9S0/giphy.gif' },
  { name: 'Heart Sparkle', url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHgzMGV0eTJhZTNidWRudmVyNHN6ODJzOTl0cGtyYW5vOGM5eHdqOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/l41JWb1m43dnS6w7e/giphy.gif' },
  { name: 'Puppy Love', url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmxtZnRyNzBncDV5cWFtcnlqZjhkamF0ZHNvNG10bWNpdG01bDBoOSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/Y4mbeBMm9vQDPMvcmO/giphy.gif' },
  { name: 'Snoopy Sleep', url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmt2ZDB4MDFwbWVhbGtpOTV3ZnAwdzhmbXh4bjgyaXgxbmdrdzBvYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/X8y7gI47g13OM/giphy.gif' }
];

// Pre-configured beautiful couple photo memories (as high-quality fallback)
const PRESET_PHOTOS = [
  { name: 'Fairy lights dinner', url: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&auto=format&fit=crop&q=80' },
  { name: 'Hands Joined', url: 'https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?w=600&auto=format&fit=crop&q=80' },
  { name: 'Beach Sunset Walks', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=80' },
  { name: 'Coffee Cup Cozy Date', url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80' }
];

// Pre-configured cinematic loop video presets
const PRESET_VIDEOS = [
  { name: 'Cozy Rain', url: 'https://assets.mixkit.co/videos/preview/mixkit-rain-falling-on-a-window-at-night-41551-large.mp4' },
  { name: 'Cozy Fireplace', url: 'https://assets.mixkit.co/videos/preview/mixkit-wood-burning-in-a-cozy-fireplace-39828-large.mp4' },
  { name: 'Sunset Ocean Wave', url: 'https://assets.mixkit.co/videos/preview/mixkit-sunset-coastline-and-gentle-waves-22122-large.mp4' }
];

export default function ChatView({
  currentUser,
  ws,
  hamzaOnline,
  anneOnline,
  currentTheme
}: ChatViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [partnerTyping, setPartnerTyping] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState<string | null>(null);

  // Quote reply reference state
  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);

  // Custom Media Tray selection drawers
  const [mediaTrayOpen, setMediaTrayOpen] = useState<'gif' | 'photo' | 'video' | null>(null);
  const [customUrlInput, setCustomUrlInput] = useState('');

  // Audio recording states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingIntervalRef = useRef<any>(null);

  // Floating pinned messages drawer state
  const [showPinnedDrawer, setShowPinnedDrawer] = useState(false);

  // Advanced features state
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [showSparksPanel, setShowSparksPanel] = useState(false);
  const [activeSparkEffect, setActiveSparkEffect] = useState<{ type: string; senderName: string } | null>(null);
  const [showPrompts, setShowPrompts] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const CONVERSATION_STARTERS = [
    "❤️ What's one thing I did recently that made you feel loved?",
    "✨ If we could teleport to each other right now, where would we go?",
    "🍿 What movie should we sync-watch next?",
    "💭 What's a silly dream you've had about us?",
    "🗺️ Let's name a country we must travel to together!",
    "☀️ Describe your perfect morning with me.",
    "💑 What's your absolute favorite memory of us?",
  ];

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const themeConfig = THEME_CONFIGS[currentTheme] || THEME_CONFIGS.galaxy;
  const partnerName = currentUser === 'anne' ? 'Hamza' : 'Anne';
  const partnerOnline = currentUser === 'hamza' ? anneOnline : hamzaOnline;

  // Sound chimes synthesizer
  const playAlertSound = (type: string) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.frequency.setValueAtTime(type === 'send' ? 523.25 : 349.23, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.25);
    } catch (e) {
      console.error(e);
    }
  };

  const triggerSparkEffect = (type: string, senderName: string) => {
    setActiveSparkEffect({ type, senderName });
    if (type === 'nudge') {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 800);
    }
    
    // Play custom sound for spark
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (type === 'kiss') {
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime); // E5
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15); // A5
      } else if (type === 'hug') {
        osc.frequency.setValueAtTime(440, audioCtx.currentTime); // A4
        osc.frequency.exponentialRampToValueAtTime(554.37, audioCtx.currentTime + 0.2); // C#5
      } else if (type === 'heartbeat') {
        osc.frequency.setValueAtTime(130, audioCtx.currentTime);
        osc.frequency.setValueAtTime(130, audioCtx.currentTime + 0.15);
      } else { // nudge
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(60, audioCtx.currentTime + 0.3);
      }
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    } catch (e) {
      console.error(e);
    }

    // Auto clear after 4 seconds
    setTimeout(() => {
      setActiveSparkEffect(null);
    }, 4000);
  };

  // 1. Load messages on mount & listen to real-time partner changes
  useEffect(() => {
    const savedMessages = localStorage.getItem('our_universe_chat_v1');
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (e) {
        console.error('Failed to parse saved messages, resetting:', e);
        localStorage.removeItem('our_universe_chat_v1');
      }
    } else {
      const initial: ChatMessage[] = [
        {
          id: '1',
          sender: 'hamza',
          text: 'Good morning, my absolute favorite person! Hope you slept well in Manila ❤️',
          timestamp: '08:02 AM',
          reactions: { '❤️': 1 },
          isPinned: true,
        },
        {
          id: '2',
          sender: 'anne',
          text: 'Good morning, Hamza! Just woke up and saw this, you made me smile instantly 🥺',
          timestamp: '08:04 AM',
          reactions: { '🥰': 1 },
        },
        {
          id: '3',
          sender: 'hamza',
          text: 'Did you check our daily conversation question today? I can’t wait to hear your answer!',
          timestamp: '08:05 AM',
        },
      ];
      setMessages(initial);
      localStorage.setItem('our_universe_chat_v1', JSON.stringify(initial));
    }
  }, []);

  // Sync with WebSockets messages
  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'chat_msg') {
          // Add incoming message
          setMessages((prev) => {
            const hasIt = prev.some((m) => m.id === data.msg.id);
            if (hasIt) return prev;
            const updated = [...prev, data.msg];
            localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
            return updated;
          });
          playAlertSound('receive');
          
          // Auto-send read receipt
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ type: 'read_receipt', sender: currentUser, msgId: data.msg.id }));
          }
        } else if (data.type === 'typing') {
          if (data.sender !== currentUser) {
            setPartnerTyping(data.isTyping);
          }
        } else if (data.type === 'read_receipt') {
          if (data.sender !== currentUser) {
            setMessages((prev) => {
              const updated = prev.map((m) => {
                if (m.id === data.msgId || data.msgId === 'all') {
                  return { ...m, isRead: true };
                }
                return m;
              });
              localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
              return updated;
            });
          }
        } else if (data.type === 'reaction') {
          setMessages((prev) => {
            const updated = prev.map((m) => {
              if (m.id === data.messageId) {
                const r = m.reactions || {};
                r[data.emoji] = (r[data.emoji] || 0) + 1;
                return { ...m, reactions: r };
              }
              return m;
            });
            localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
            return updated;
          });
        } else if (data.type === 'pin_toggle') {
          setMessages((prev) => {
            const updated = prev.map((m) => {
              if (m.id === data.messageId) {
                return { ...m, isPinned: data.isPinned };
              }
              return m;
            });
            localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
            return updated;
          });
        } else if (data.type === 'delete_msg') {
          setMessages((prev) => {
            const updated = prev.filter((m) => m.id !== data.msgId);
            localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
            return updated;
          });
        } else if (data.type === 'edit_msg') {
          setMessages((prev) => {
            const updated = prev.map((m) => {
              if (m.id === data.msgId) {
                return { ...m, text: data.newText, isEdited: true };
              }
              return m;
            });
            localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
            return updated;
          });
        } else if (data.type === 'nudge_spark') {
          if (data.sender !== currentUser) {
            triggerSparkEffect(data.sparkType, data.sender);
          }
        }
      } catch (err) {
        console.error('Error parsing chat websocket packet:', err);
      }
    };

    ws.addEventListener('message', handleMessage);
    
    // Broadcast read receipt for all unread partner messages on open
    const sendReadReceipt = () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'read_receipt', sender: currentUser, msgId: 'all' }));
      }
    };

    if (ws.readyState === WebSocket.OPEN) {
      sendReadReceipt();
    } else {
      ws.addEventListener('open', sendReadReceipt);
    }

    return () => {
      ws.removeEventListener('message', handleMessage);
      ws.removeEventListener('open', sendReadReceipt);
    };
  }, [ws, currentUser]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, partnerTyping]);

  // Broadcaster helper
  const saveAndBroadcastMessage = (newMsg: ChatMessage & { replyToId?: string, replyToText?: string, replyToSender?: string }) => {
    setMessages((prev) => {
      const updated = [...prev, newMsg];
      localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
      return updated;
    });

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'chat_msg', msg: newMsg }));
    }
  };

  // Typing Broadcaster
  const handleInputChange = (text: string) => {
    setInputText(text);
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'typing',
        sender: currentUser,
        isTyping: text.length > 0
      }));
    }
  };

  // Send textual/quoted messages
  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage & { replyToId?: string; replyToText?: string; replyToSender?: string } = {
      id: Date.now().toString(),
      sender: currentUser,
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    if (replyingTo) {
      newMsg.replyToId = replyingTo.id;
      newMsg.replyToText = replyingTo.text;
      newMsg.replyToSender = replyingTo.sender;
    }

    saveAndBroadcastMessage(newMsg);
    setInputText('');
    setReplyingTo(null);
    playAlertSound('send');

    // Reset typing status on other partner's device
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'typing', sender: currentUser, isTyping: false }));
    }
  };

  // Toggle Pins
  const togglePin = (msgId: string, currentPinStatus?: boolean) => {
    const nextStatus = !currentPinStatus;
    setMessages((prev) => {
      const updated = prev.map((m) => {
        if (m.id === msgId) return { ...m, isPinned: nextStatus };
        return m;
      });
      localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
      return updated;
    });

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'pin_toggle', messageId: msgId, isPinned: nextStatus }));
    }
    setShowEmojiPicker(null);
  };

  // Add Emoji Reactions
  const addReaction = (msgId: string, emoji: string) => {
    setMessages((prev) => {
      const updated = prev.map((m) => {
        if (m.id === msgId) {
          const r = m.reactions || {};
          r[emoji] = (r[emoji] || 0) + 1;
          return { ...m, reactions: r };
        }
        return m;
      });
      localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
      return updated;
    });

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'reaction', messageId: msgId, emoji }));
    }
    setShowEmojiPicker(null);
  };

  // Delete message handler
  const deleteMessage = (msgId: string) => {
    setMessages((prev) => {
      const updated = prev.filter((m) => m.id !== msgId);
      localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
      return updated;
    });
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'delete_msg', msgId }));
    }
    setShowEmojiPicker(null);
  };

  // Edit message handlers
  const startEditingMessage = (msgId: string, currentText: string) => {
    setEditingMessageId(msgId);
    setEditingText(currentText);
    setShowEmojiPicker(null);
  };

  const saveEditedMessage = (msgId: string) => {
    if (!editingText.trim()) return;
    setMessages((prev) => {
      const updated = prev.map((m) => {
        if (m.id === msgId) {
          return { ...m, text: editingText.trim(), isEdited: true };
        }
        return m;
      });
      localStorage.setItem('our_universe_chat_v1', JSON.stringify(updated));
      return updated;
    });
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'edit_msg', msgId, newText: editingText.trim() }));
    }
    setEditingMessageId(null);
    setEditingText('');
  };

  // Spark signal broadcaster
  const sendSparkNudge = (sparkType: string) => {
    triggerSparkEffect(sparkType, currentUser);
    
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'nudge_spark', sparkType, sender: currentUser }));
    }
    
    const emojiMap: { [key: string]: string } = {
      kiss: '💋 Kiss',
      hug: '🫂 Hug',
      heartbeat: '💓 Heartbeat',
      nudge: '⚡ Nudge'
    };
    
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: currentUser,
      text: `[SPARK] Sent you a real-time virtual ${emojiMap[sparkType] || sparkType}! ✨`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    
    saveAndBroadcastMessage(newMsg);
    setShowSparksPanel(false);
  };

  // 2. Local File/Photo to Base64 conversions
  const handleLocalPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isVideo = file.type.startsWith('video/');
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      const base64Data = reader.result as string;
      const newMsg: ChatMessage = {
        id: Date.now().toString(),
        sender: currentUser,
        text: isVideo ? `Shared a sweet video memory 🎥` : `Shared a sweet photo of us 📸`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mediaUrl: base64Data,
        mediaType: isVideo ? 'video' : 'image'
      };

      saveAndBroadcastMessage(newMsg);
      setMediaTrayOpen(null);
    };
  };

  // Send Preset Medias
  const sendPresetMedia = (type: 'gif' | 'photo' | 'video', url: string, label: string) => {
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: currentUser,
      text: type === 'gif' ? `Sent a sweet dynamic emoji [${label}] 🌸` :
            type === 'video' ? `Enjoying a cinematic moment: ${label} 🎥` : `Reminiscing a cozy date: ${label} 📸`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mediaUrl: url,
      mediaType: type === 'video' ? 'video' : type === 'gif' ? 'gif' : 'image'
    };

    saveAndBroadcastMessage(newMsg);
    setMediaTrayOpen(null);
    setCustomUrlInput('');
  };

  // Send Custom Medias via URL
  const handleCustomUrlSubmit = (type: 'photo' | 'video') => {
    if (!customUrlInput.trim()) return;
    sendPresetMedia(type, customUrlInput, 'Custom Web Link');
  };

  // 3. Audio Recording Mechanics
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64Audio = reader.result as string;
          const newMsg: ChatMessage = {
            id: Date.now().toString(),
            sender: currentUser,
            text: `Voice Note (${recordingSeconds}s) 🎤`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            mediaUrl: base64Audio,
            mediaType: 'voice',
          };
          saveAndBroadcastMessage(newMsg);
        };
        stream.getTracks().forEach((track) => track.stop());
      };

      setRecordingSeconds(0);
      setIsRecording(true);
      mediaRecorder.start();

      recordingIntervalRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      console.error('Mic capture failed:', err);
      alert('Microphone access is required to record beautiful voice notes. Please review permission settings.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
  };

  // Custom Playback Component for recorded Base64 voice notes
  const VoicePlayer = ({ url }: { url: string }) => {
    const [playing, setPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const togglePlay = () => {
      if (!audioRef.current) {
        audioRef.current = new Audio(url);
        audioRef.current.onended = () => setPlaying(false);
      }
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        audioRef.current.play().catch(e => console.error(e));
        setPlaying(true);
      }
    };

    useEffect(() => {
      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
        }
      };
    }, []);

    return (
      <div className="flex items-center gap-3 bg-black/25 px-4 py-2.5 rounded-2xl border border-white/5 mt-1.5 min-w-[200px]">
        <button
          type="button"
          onClick={togglePlay}
          className="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 cursor-pointer active:scale-90 transition-all border border-white/10"
        >
          {playing ? <Pause className="w-4.5 h-4.5 fill-current" /> : <Play className="w-4.5 h-4.5 fill-current ml-0.5" />}
        </button>
        <div className="flex-1">
          <div className="text-[10px] text-gray-300 font-mono flex justify-between">
            <span>Recorded Note</span>
            <span>Live Wave</span>
          </div>
          <div className="flex gap-[3px] items-center mt-2 h-4">
            {[6, 12, 16, 8, 14, 5, 11, 15, 7, 10, 4, 13, 9, 6, 14].map((h, i) => (
              <div
                key={i}
                className={`w-[2.5px] rounded-full transition-all ${playing ? 'bg-white animate-pulse' : 'bg-white/40'}`}
                style={{
                  height: `${h}px`,
                  animationDelay: `${i * 80}ms`
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  // 4. Swipe Gestures to Reply (iOS style)
  const swipeHandlers = (msg: ChatMessage) => {
    let startX = 0;
    return {
      onTouchStart: (e: React.TouchEvent) => {
        startX = e.touches[0].clientX;
      },
      onTouchEnd: (e: React.TouchEvent) => {
        const currentX = e.changedTouches[0].clientX;
        const diffX = currentX - startX;
        // Swipe Right triggers reply
        if (diffX > 65) {
          setReplyingTo(msg);
          playAlertSound('receive');
        }
      }
    };
  };

  return (
    <div className="h-[80vh] flex items-stretch">
      
      {/* Messages Column (Full width) */}
      <motion.div
        animate={isShaking ? { x: [-8, 8, -8, 8, -4, 4, -2, 2, 0], y: [-3, 3, -3, 3, -1, 1, 0] } : {}}
        transition={{ duration: 0.5 }}
        className={`w-full glass-card rounded-[28px] border flex flex-col justify-between overflow-hidden relative ${themeConfig.cardClass}`}
      >
        
        {/* Real-time Sparks Fullscreen Overlay Effect */}
        <AnimatePresence>
          {activeSparkEffect && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-40 bg-neutral-950/80 backdrop-blur-[2px] flex flex-col items-center justify-center pointer-events-none"
            >
              <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
                {activeSparkEffect.type === 'kiss' && (
                  <div className="space-y-4 text-center z-50">
                    <motion.span 
                      animate={{ scale: [1, 1.4, 1], rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-9xl block drop-shadow-[0_0_35px_rgba(239,68,68,0.8)]"
                    >
                      💋
                    </motion.span>
                    <h2 className="text-2xl font-display font-bold text-white capitalize drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      {activeSparkEffect.senderName} sent you a warm kiss!
                    </h2>
                    {Array.from({ length: 15 }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ y: 300, x: (Math.random() - 0.5) * 300, opacity: 0, scale: 0.5 }}
                        animate={{ y: -300, x: (Math.random() - 0.5) * 500, opacity: [0, 1, 1, 0], scale: [0.5, 1.5, 1, 0] }}
                        transition={{ duration: 3, delay: i * 0.15, repeat: Infinity }}
                        className="absolute text-3xl"
                      >
                        💋
                      </motion.span>
                    ))}
                  </div>
                )}

                {activeSparkEffect.type === 'hug' && (
                  <div className="space-y-4 text-center z-50">
                    <motion.span 
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-9xl block drop-shadow-[0_0_35px_rgba(245,158,11,0.8)]"
                    >
                      🫂
                    </motion.span>
                    <h2 className="text-2xl font-display font-bold text-white capitalize drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      Cozy warm hug from {activeSparkEffect.senderName}!
                    </h2>
                    {Array.from({ length: 12 }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ y: 200, x: (Math.random() - 0.5) * 200, opacity: 0, scale: 0.5 }}
                        animate={{ y: -250, x: (Math.random() - 0.5) * 400, opacity: [0, 1, 0], scale: [0.5, 1.2, 0] }}
                        transition={{ duration: 2.5, delay: i * 0.2 }}
                        className="absolute text-2xl"
                      >
                        🤗
                      </motion.span>
                    ))}
                  </div>
                )}

                {activeSparkEffect.type === 'heartbeat' && (
                  <div className="space-y-4 text-center z-50">
                    <motion.span
                      animate={{ scale: [1, 1.3, 1, 1.3, 1] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                      className="text-9xl block text-red-500 drop-shadow-[0_0_40px_rgba(239,68,68,1)]"
                    >
                      ❤️
                    </motion.span>
                    <h2 className="text-2xl font-display font-bold text-white capitalize drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      {activeSparkEffect.senderName}'s heart is beating for you!
                    </h2>
                  </div>
                )}

                {activeSparkEffect.type === 'nudge' && (
                  <div className="space-y-4 text-center z-50">
                    <motion.span 
                      animate={{ rotate: [-10, 10, -10, 10, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="text-9xl block text-yellow-400 drop-shadow-[0_0_35px_rgba(250,204,21,0.9)]"
                    >
                      ⚡
                    </motion.span>
                    <h2 className="text-2xl font-display font-bold text-white capitalize drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                      BZZZ! {activeSparkEffect.senderName} nudged your space!
                    </h2>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat Header */}
        <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-white/5 border flex items-center justify-center font-display font-bold capitalize ${themeConfig.accent} border-white/10`}>
              {partnerName[0]}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white capitalize">{partnerName}</h3>
              <p className="text-[10px] font-mono flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${partnerOnline ? 'bg-emerald-500 animate-pulse' : 'bg-gray-500'}`} />
                {partnerOnline ? 'Connected Space' : 'Offline Orbit'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 relative">
            <button
              onClick={() => setShowPinnedDrawer(!showPinnedDrawer)}
              className="text-xs font-mono flex items-center gap-1.5 px-3 py-1.5 rounded-full border bg-white/5 border-white/10 hover:bg-white/10 text-gray-300 hover:text-white transition-all cursor-pointer"
            >
              <Pin className="w-3 h-3 rotate-45 text-gold" />
              Pinned Memories ({messages.filter(m => m.isPinned).length})
            </button>

            {/* Quick Sparks Trigger */}
            <button
              type="button"
              onClick={() => setShowSparksPanel(!showSparksPanel)}
              className={`p-1.5 rounded-full border bg-white/5 transition-all cursor-pointer ${showSparksPanel ? 'border-yellow-400 text-yellow-400' : 'border-white/10 text-gray-300 hover:text-white'}`}
              title="Send instant Spark Nudge"
            >
              <Zap className="w-3.5 h-3.5 animate-pulse" />
            </button>

            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => {
                setShowSearch(!showSearch);
                if (showSearch) setSearchTerm('');
              }}
              className={`p-1.5 rounded-full border bg-white/5 transition-all cursor-pointer ${showSearch ? 'border-gold text-gold' : 'border-white/10 text-gray-300 hover:text-white'}`}
              title="Search Messages"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <div className={`text-xs font-mono hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${themeConfig.badgeClass}`}>
              <Sparkles className="w-3.5 h-3.5" />
              LDR Synced Link
            </div>

            {/* Sparks Selection Absolute Dropdown */}
            <AnimatePresence>
              {showSparksPanel && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-10 w-64 rounded-2xl bg-neutral-950/95 border border-white/10 p-4 backdrop-blur-xl shadow-2xl z-50 space-y-3"
                >
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <h4 className="text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 text-yellow-400">
                      <Zap className="w-3 h-3" />
                      Couple Sparks
                    </h4>
                    <button
                      onClick={() => setShowSparksPanel(false)}
                      className="text-gray-400 hover:text-white text-xs p-1"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => sendSparkNudge('kiss')}
                      className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-red-500/10 hover:border-red-500/30 text-center transition-all cursor-pointer group"
                    >
                      <span className="text-2xl block group-hover:scale-125 transition-transform">💋</span>
                      <span className="text-[10px] font-mono text-gray-400 group-hover:text-white mt-1 block">Send Kiss</span>
                    </button>
                    <button
                      onClick={() => sendSparkNudge('hug')}
                      className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-orange-500/10 hover:border-orange-500/30 text-center transition-all cursor-pointer group"
                    >
                      <span className="text-2xl block group-hover:scale-125 transition-transform">🫂</span>
                      <span className="text-[10px] font-mono text-gray-400 group-hover:text-white mt-1 block">Send Hug</span>
                    </button>
                    <button
                      onClick={() => sendSparkNudge('heartbeat')}
                      className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-red-500/10 hover:border-red-500/30 text-center transition-all cursor-pointer group"
                    >
                      <span className="text-2xl block group-hover:scale-125 transition-transform animate-pulse">💓</span>
                      <span className="text-[10px] font-mono text-gray-400 group-hover:text-white mt-1 block">Heartbeat</span>
                    </button>
                    <button
                      onClick={() => sendSparkNudge('nudge')}
                      className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-yellow-500/10 hover:border-yellow-500/30 text-center transition-all cursor-pointer group"
                    >
                      <span className="text-2xl block group-hover:scale-125 transition-transform">⚡</span>
                      <span className="text-[10px] font-mono text-gray-400 group-hover:text-white mt-1 block">Nudge Screen</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pinned Messages absolute dropdown */}
            <AnimatePresence>
              {showPinnedDrawer && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-10 w-80 max-h-96 overflow-y-auto rounded-2xl bg-neutral-950/95 border border-white/10 p-4 backdrop-blur-xl shadow-2xl z-50 space-y-3 scrollbar-thin"
                >
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <h4 className="text-[10px] font-mono uppercase tracking-widest flex items-center gap-1.5 text-gold">
                      <Pin className="w-3 h-3 rotate-45" />
                      Pinned Messages
                    </h4>
                    <button
                      onClick={() => setShowPinnedDrawer(false)}
                      className="text-gray-400 hover:text-white text-xs p-1"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-2.5 max-h-[250px] overflow-y-auto pr-1">
                    {messages.filter(m => m.isPinned).length === 0 ? (
                      <p className="text-[10px] text-gray-500 italic py-2 text-center">No pinned memories yet.</p>
                    ) : (
                      messages.filter(m => m.isPinned).map((m) => (
                        <div key={m.id} className="bg-white/5 p-2.5 rounded-xl border border-white/5 text-xs relative group text-left">
                          <p className="font-semibold text-[9px] uppercase tracking-wider text-gold-light mb-0.5 capitalize">{m.sender}</p>
                          <p className="text-gray-300 line-clamp-3 text-xs pr-4">{m.text}</p>
                          <button
                            type="button"
                            onClick={() => togglePin(m.id, true)}
                            className="absolute top-2 right-2 text-gray-500 hover:text-red-400 transition-opacity"
                            title="Unpin"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Real-time Search Input Bar */}
        <AnimatePresence>
          {showSearch && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-6 py-3.5 bg-black/35 border-b border-white/10 flex items-center gap-3 z-10 backdrop-blur-md"
            >
              <Search className="w-4 h-4 text-gold-light" />
              <input
                type="text"
                placeholder="Search sweet notes, shared moments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-transparent border-none text-sm text-white focus:outline-none placeholder-gray-500 font-mono"
                autoFocus
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="text-xs text-gray-400 hover:text-white px-2 font-mono"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setShowSearch(false);
                  setSearchTerm('');
                }}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          <AnimatePresence initial={false}>
            {(() => {
              const filteredMessages = messages.filter((m) => {
                if (!searchTerm.trim()) return true;
                return (m.text || '').toLowerCase().includes(searchTerm.toLowerCase());
              });

              if (searchTerm.trim() && filteredMessages.length === 0) {
                return (
                  <div className="text-center py-12 font-mono text-xs text-gray-500">
                    No sweet notes matched "{searchTerm}" 🥺
                  </div>
                );
              }

              return filteredMessages.map((m) => {
                const isMe = m.sender === currentUser;
                const hasRepliedMsg = !!m.replyToId;
                
                return (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className={`flex ${isMe ? 'justify-end' : 'justify-start'} items-end gap-2.5 group relative`}
                    {...swipeHandlers(m)}
                  >
                    {!isMe && (
                      <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-gray-400 capitalize">
                        {m.sender[0]}
                      </div>
                    )}

                    <div className="space-y-1.5 max-w-[70%]">
                      
                      {/* Render Reply Quoted preview if it exists */}
                      {hasRepliedMsg && (
                        <div className={`text-[11px] font-mono p-2.5 px-3.5 rounded-2xl bg-black/30 border border-white/5 text-gray-400 backdrop-blur-md flex items-center gap-2 max-w-sm ${isMe ? 'rounded-br-none ml-auto' : 'rounded-bl-none'}`}>
                          <CornerUpLeft className="w-3 h-3 text-gold-light" />
                          <span className="font-semibold capitalize text-gold-light">{m.replyToSender}:</span>
                          <span className="truncate">{m.replyToText}</span>
                        </div>
                      )}

                      {/* Bubble Content */}
                      <div
                        className={`p-4 rounded-[22px] relative transition-all duration-300 ${
                          isMe
                            ? `bg-gradient-to-tr ${themeConfig.gradient} text-dark-bg font-medium shadow-lg rounded-br-none`
                            : 'bg-white/10 text-white rounded-bl-none border border-white/5'
                        }`}
                        style={{
                          boxShadow: isMe ? `0 12px 25px -8px rgba(${currentTheme === 'galaxy' ? '212,175,55' : '255,255,255'}, 0.15)` : 'none'
                        }}
                      >
                        {/* Media image or gif */}
                        {(m.mediaType === 'image' || m.mediaType === 'gif') && m.mediaUrl && (
                          <div className="rounded-xl overflow-hidden mb-2 max-w-sm border border-white/5">
                            <img
                              src={m.mediaUrl}
                              alt="Shared memory link"
                              className="w-full h-auto object-cover max-h-48 hover:scale-105 transition-transform duration-500"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}

                        {/* Media video */}
                        {m.mediaType === 'video' && m.mediaUrl && (
                          <div className="rounded-xl overflow-hidden mb-2 max-w-sm border border-white/5 bg-black/40">
                            <video
                              src={m.mediaUrl}
                              controls
                              className="w-full h-auto object-cover max-h-48"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}

                        {/* Media voice note player */}
                        {m.mediaType === 'voice' && m.mediaUrl && (
                          <VoicePlayer url={m.mediaUrl} />
                        )}

                        {/* Text content / Inline Edit Panel */}
                        {m.text && m.mediaType !== 'voice' && (
                          editingMessageId === m.id ? (
                            <div className="space-y-2 py-1 min-w-[200px]">
                              <textarea
                                value={editingText}
                                onChange={(e) => setEditingText(e.target.value)}
                                className="w-full text-xs p-2.5 bg-black/50 border border-white/20 rounded-xl text-white focus:outline-none focus:border-white resize-none font-mono"
                                rows={2.5}
                                autoFocus
                              />
                              <div className="flex justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setEditingMessageId(null)}
                                  className="px-2.5 py-1 bg-white/10 hover:bg-white/15 text-[9px] font-mono rounded text-gray-300"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={() => saveEditedMessage(m.id)}
                                  className="px-2.5 py-1 bg-white text-black font-semibold text-[9px] font-mono rounded"
                                >
                                  Save
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div>
                              <p className="text-sm break-words leading-relaxed">{m.text}</p>
                              {m.text.includes('[SPARK]') && (
                                <div className="mt-1.5 flex items-center gap-1.5 text-[9px] text-yellow-300 font-mono bg-white/5 py-1 px-2.5 rounded-lg border border-white/5">
                                  <Zap className="w-3 h-3 text-yellow-300 animate-pulse" />
                                  Spark Nudge Signal Triggered
                                </div>
                              )}
                            </div>
                          )
                        )}

                        {/* Pinned visual flag */}
                        {m.isPinned && (
                          <Pin className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 text-amber-300 fill-current drop-shadow" />
                        )}
                      </div>

                      {/* Meta info & Reaction drawer */}
                      <div className={`flex items-center gap-2 text-[9px] text-gray-500 font-mono ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <span>{m.timestamp} {m.isEdited && <span className="text-gray-600 font-mono text-[8px] ml-0.5">(edited)</span>}</span>

                        {/* Read receipts */}
                        {isMe && (
                          <span className="flex items-center">
                            {m.isRead ? (
                              <CheckCheck className={`w-3.5 h-3.5 ${themeConfig.accent}`} title="Read" />
                            ) : (
                              <Check className="w-3.5 h-3.5 text-gray-600" title="Sent" />
                            )}
                          </span>
                        )}
                        
                        {/* Active reactions list */}
                        {m.reactions && Object.entries(m.reactions).map(([emo, count]) => (
                          <span key={emo} className="bg-white/5 px-2 py-0.5 rounded-full border border-white/10 text-[11px] font-sans flex items-center gap-1">
                            {emo} <span className="font-mono text-[9px] text-gray-400">{count}</span>
                          </span>
                        ))}

                        {/* Message hover actions (reply, react, pin, edit, delete) */}
                        <div className="opacity-0 group-hover:opacity-100 transition-all flex items-center gap-2 ml-1">
                          <button
                            type="button"
                            onClick={() => setReplyingTo(m)}
                            className="hover:text-gold cursor-pointer"
                            title="Quote Reply"
                          >
                            <CornerUpLeft className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setShowEmojiPicker(m.id)}
                            className="hover:text-gold cursor-pointer"
                            title="React / More"
                          >
                            <Smile className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => togglePin(m.id, m.isPinned)}
                            className={`hover:text-gold cursor-pointer ${m.isPinned ? 'text-gold' : ''}`}
                            title={m.isPinned ? 'Unpin Message' : 'Pin Message'}
                          >
                            <Pin className="w-3 h-3" />
                          </button>
                          {isMe && m.mediaType !== 'voice' && (
                            <button
                              type="button"
                              onClick={() => startEditingMessage(m.id, m.text)}
                              className="hover:text-gold cursor-pointer text-gray-500"
                              title="Edit Message"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                          )}
                          {isMe && (
                            <button
                              type="button"
                              onClick={() => deleteMessage(m.id)}
                              className="hover:text-red-400 cursor-pointer text-gray-500"
                              title="Delete Message"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>

                    </div>

                    {/* Reaction Popup Floating Panel */}
                    {showEmojiPicker === m.id && (
                      <div className="absolute z-20 bg-neutral-900 border border-white/15 p-2 rounded-full flex gap-1.5 shadow-2xl items-center">
                        {['❤️', '🥰', '🥺', '😂', '🔥', '✨'].map((emo) => (
                          <button
                            key={emo}
                            onClick={() => addReaction(m.id, emo)}
                            className="hover:scale-130 transition-transform text-lg cursor-pointer"
                          >
                            {emo}
                          </button>
                        ))}
                        <div className="w-px h-4 bg-white/10" />
                        <button
                          type="button"
                          onClick={() => togglePin(m.id, m.isPinned)}
                          className={`text-[10px] px-2 py-0.5 font-mono rounded hover:bg-white/5 flex items-center gap-1 ${m.isPinned ? 'text-gold' : 'text-gray-400'}`}
                        >
                          <Pin className="w-2.5 h-2.5" /> {m.isPinned ? 'Unpin' : 'Pin'}
                        </button>
                        {isMe && m.mediaType !== 'voice' && (
                          <button
                            type="button"
                            onClick={() => startEditingMessage(m.id, m.text)}
                            className="text-[10px] px-2 py-0.5 font-mono rounded hover:bg-white/5 flex items-center gap-1 text-gray-400 hover:text-white"
                          >
                            <Edit2 className="w-2.5 h-2.5" /> Edit
                          </button>
                        )}
                        {isMe && (
                          <button
                            type="button"
                            onClick={() => deleteMessage(m.id)}
                            className="text-[10px] px-2 py-0.5 font-mono rounded hover:bg-white/5 flex items-center gap-1 text-red-400 hover:bg-red-950/25"
                          >
                            <Trash2 className="w-2.5 h-2.5" /> Delete
                          </button>
                        )}
                      </div>
                    )}

                  </motion.div>
                );
              });
            })()}

            {/* Live Typing dots overlay */}
            {partnerTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start items-center gap-2 text-[11px] text-gray-500 font-mono"
              >
                <span className="capitalize">{partnerName}</span> is writing
                <div className="flex gap-1 ml-1 items-center h-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Reply Quoted Input Bar Indicator */}
        {replyingTo && (
          <div className="px-6 py-2 bg-black/40 border-t border-white/5 flex items-center justify-between z-10 backdrop-blur-md">
            <div className="flex items-center gap-2.5 text-xs text-gray-300 font-mono truncate">
              <CornerUpLeft className="w-3.5 h-3.5 text-gold-light" />
              <span>Replying to <span className="capitalize font-bold text-gold-light">{replyingTo.sender}</span>:</span>
              <span className="italic text-gray-400 truncate max-w-md">"{replyingTo.text}"</span>
            </div>
            <button
              type="button"
              onClick={() => setReplyingTo(null)}
              className="p-1 rounded-full hover:bg-white/5 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Media Selection Drawer Trays */}
        {mediaTrayOpen && (
          <div className="bg-neutral-950/95 border-t border-white/10 p-4 z-15 backdrop-blur-xl space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <h4 className="text-xs font-mono uppercase text-gold tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Couple Preset Tray ({mediaTrayOpen.toUpperCase()})
              </h4>
              <button
                type="button"
                onClick={() => setMediaTrayOpen(null)}
                className="text-xs font-mono text-gray-400 hover:text-white"
              >
                ✕ Close
              </button>
            </div>

            {/* GIF Presets Grid */}
            {mediaTrayOpen === 'gif' && (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {PRESET_GIFS.map((gif) => (
                  <button
                    key={gif.name}
                    type="button"
                    onClick={() => sendPresetMedia('gif', gif.url, gif.name)}
                    className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-gold/30 transition-all flex flex-col items-center cursor-pointer"
                  >
                    <img src={gif.url} alt={gif.name} className="w-10 h-10 object-contain rounded" referrerPolicy="no-referrer" />
                    <span className="text-[9px] text-gray-400 mt-1 font-mono">{gif.name}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Photo Presets Grid */}
            {mediaTrayOpen === 'photo' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PRESET_PHOTOS.map((ph) => (
                    <button
                      key={ph.name}
                      type="button"
                      onClick={() => sendPresetMedia('photo', ph.url, ph.name)}
                      className="p-1 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-gold/30 overflow-hidden relative group cursor-pointer aspect-video"
                    >
                      <img src={ph.url} alt={ph.name} className="w-full h-full object-cover rounded-lg group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-black/40 flex items-end p-1.5">
                        <span className="text-[8px] text-white font-mono truncate">{ph.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
                {/* Manual Photo file selector or Custom URL Input */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold rounded-xl text-gray-300 hover:text-white flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Paperclip className="w-4 h-4 text-gold-light" />
                    Upload Local Photo / Video File
                  </button>
                  <div className="flex-1 flex gap-2">
                    <input
                      type="text"
                      placeholder="Or paste an image web URL here..."
                      value={customUrlInput}
                      onChange={(e) => setCustomUrlInput(e.target.value)}
                      className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleCustomUrlSubmit('photo')}
                      className="px-3 bg-gold text-dark-bg text-xs font-bold rounded-xl"
                    >
                      Send URL
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Video Presets Grid */}
            {mediaTrayOpen === 'video' && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  {PRESET_VIDEOS.map((vid) => (
                    <button
                      key={vid.name}
                      type="button"
                      onClick={() => sendPresetMedia('video', vid.url, vid.name)}
                      className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-left space-y-1.5 cursor-pointer"
                    >
                      <div className="w-full h-12 rounded bg-black/50 flex items-center justify-center">
                        <Video className="w-5 h-5 text-gold-light" />
                      </div>
                      <p className="text-[10px] font-mono text-gray-300 font-bold truncate">{vid.name}</p>
                    </button>
                  ))}
                </div>
                {/* Custom Video URL Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Paste direct MP4 video web URL here..."
                    value={customUrlInput}
                    onChange={(e) => setCustomUrlInput(e.target.value)}
                    className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleCustomUrlSubmit('video')}
                    className="px-4 bg-gold text-dark-bg text-xs font-bold rounded-xl"
                  >
                    Send Video Link
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Conversation Starters sliding pill panel */}
        <AnimatePresence>
          {showPrompts && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-4 py-2.5 bg-neutral-950/70 border-t border-white/10 z-10 flex gap-2 overflow-x-auto scrollbar-none backdrop-blur-md"
            >
              {CONVERSATION_STARTERS.map((promptText, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setInputText(promptText);
                    setShowPrompts(false);
                  }}
                  className="flex-shrink-0 bg-white/5 border border-white/10 hover:border-red-400/50 hover:bg-red-500/5 text-gray-300 hover:text-white px-3 py-1.5 rounded-full text-[10px] font-mono transition-all duration-300 cursor-pointer"
                >
                  {promptText}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat Footer / Form */}
        <form onSubmit={handleSend} className="p-4 bg-white/5 border-t border-white/10 flex items-center gap-3.5 z-10">
          
          {/* File hidden input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleLocalPhotoUpload}
            accept="image/*,video/*"
            className="hidden"
          />

          {/* Photo Media Trigger */}
          <button
            type="button"
            onClick={() => setMediaTrayOpen(mediaTrayOpen === 'photo' ? null : 'photo')}
            className={`p-2.5 rounded-xl bg-white/5 border text-gray-400 hover:text-white transition-colors cursor-pointer ${mediaTrayOpen === 'photo' ? 'border-gold/50 bg-gold/5' : 'border-white/10 hover:bg-white/10'}`}
            title="Upload/Choose Photo"
          >
            <ImageIcon className="w-4.5 h-4.5" />
          </button>
          
          {/* Video Media Trigger */}
          <button
            type="button"
            onClick={() => setMediaTrayOpen(mediaTrayOpen === 'video' ? null : 'video')}
            className={`p-2.5 rounded-xl bg-white/5 border text-gray-400 hover:text-white transition-colors cursor-pointer ${mediaTrayOpen === 'video' ? 'border-gold/50 bg-gold/5' : 'border-white/10 hover:bg-white/10'}`}
            title="Send Video"
          >
            <Video className="w-4.5 h-4.5" />
          </button>

          {/* GIF Media Trigger */}
          <button
            type="button"
            onClick={() => setMediaTrayOpen(mediaTrayOpen === 'gif' ? null : 'gif')}
            className={`p-2.5 rounded-xl bg-white/5 border text-gray-400 hover:text-white transition-colors cursor-pointer ${mediaTrayOpen === 'gif' ? 'border-gold/50 bg-gold/5' : 'border-white/10 hover:bg-white/10'}`}
            title="GIF Search"
          >
            <Smile className="w-4.5 h-4.5" />
          </button>

          {/* Audio Recording Mic Controls */}
          {isRecording ? (
            <div className="flex-1 bg-red-950/40 border border-red-500/30 rounded-xl px-4 py-2 text-xs flex items-center justify-between">
              <span className="flex items-center gap-2 text-red-400 font-mono">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                Recording Sound Note • {recordingSeconds}s
              </span>
              <button
                type="button"
                onClick={stopRecording}
                className="px-3.5 py-1 bg-red-600 text-white rounded-lg text-[10px] font-bold font-mono tracking-wider uppercase hover:bg-red-700"
              >
                Stop & Send
              </button>
            </div>
          ) : (
            <>
              {/* Conversation Prompts trigger button */}
              <button
                type="button"
                onClick={() => setShowPrompts(!showPrompts)}
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${showPrompts ? 'border-red-400 bg-red-500/10 text-red-400' : 'border-white/10 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'}`}
                title="Conversation Starters"
              >
                <Heart className="w-4.5 h-4.5" />
              </button>

              <button
                type="button"
                onClick={startRecording}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Record Voice Note"
              >
                <Mic className="w-4.5 h-4.5" />
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder={`Say something beautiful, ${currentUser}...`}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold/50 placeholder-gray-500"
              />
            </>
          )}

          <button
            type="submit"
            className={`p-3.5 rounded-xl font-semibold transition-all cursor-pointer active:scale-95 bg-gradient-to-r ${themeConfig.gradient} text-dark-bg`}
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
      </motion.div>

    </div>
  );
}

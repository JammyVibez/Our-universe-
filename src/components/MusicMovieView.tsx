import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, Music, Video, Sparkles, Send, Heart, Star, Smile, Share2, Plus, X, Laptop, ExternalLink, Info } from 'lucide-react';
import { Song, UserType } from '../types';

interface MusicMovieViewProps {
  currentUser: UserType;
}

export default function MusicMovieView({ currentUser }: MusicMovieViewProps) {
  const [activeTab, setActiveTab] = useState<'music' | 'movie'>('music');

  // --- Music Room States ---
  const [playlist, setPlaylist] = useState<Song[]>([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lyricsLineIndex, setLyricsLineIndex] = useState(0);
  const [dedicationMsg, setDedicationMsg] = useState('');
  const [dedicateTitle, setDedicateTitle] = useState('');
  const [dedicateArtist, setDedicateArtist] = useState('');
  const [showDedicateForm, setShowDedicateForm] = useState(false);

  // Custom streaming links states (pasted URLs)
  const [customMusicUrl, setCustomMusicUrl] = useState('');
  const [inputMusicUrl, setInputMusicUrl] = useState('');
  const [customMovieUrl, setCustomMovieUrl] = useState('');
  const [inputMovieUrl, setInputMovieUrl] = useState('');
  const [inputMovieTitle, setInputMovieTitle] = useState('');

  // Initial gorgeous tracklist
  useEffect(() => {
    const saved = localStorage.getItem('our_universe_playlist_v1');
    if (saved) {
      setPlaylist(JSON.parse(saved));
    } else {
      const initial: Song[] = [
        {
          id: '1',
          title: 'Adore You',
          artist: 'Harry Styles',
          album: 'Fine Line',
          url: '',
          coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&auto=format&fit=crop&q=80',
          dedicatedBy: 'hamza',
          dedicationMessage: 'Every single lyric of this song is exactly how I feel when I think of you.',
          lyrics: "Walk in your rainbow paradise\nStrawberry lipstick state of mind\nI get so lost inside your eyes\nWould you believe it?\nYou don't have to say you love me\nYou don't have to say nothing\nYou don't have to say you're mine\nI'd walk through fire for you\nJust let me adore you",
          moodTag: 'Adoration',
        },
        {
          id: '2',
          title: 'Lover',
          artist: 'Taylor Swift',
          album: 'Lover',
          url: '',
          coverUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
          dedicatedBy: 'anne',
          dedicationMessage: 'Our official promise song. I can’t wait to dance to this in our kitchen.',
          lyrics: "We could leave the Christmas lights up 'til January\nAnd this is our place, we make the rules\nThere's a dazzling haze, a mysterious way about you dear\nHave I known you twenty seconds or twenty years?\nCan I go where you go?\nCan we always be this close forever and ever?",
          moodTag: 'Romantic',
        },
        {
          id: '3',
          title: 'Yellow',
          artist: 'Coldplay',
          album: 'Parachutes',
          url: '',
          coverUrl: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=300&auto=format&fit=crop&q=80',
          dedicatedBy: 'hamza',
          dedicationMessage: 'For my star that shines brighter than the whole night sky.',
          lyrics: "Look at the stars\nLook how they shine for you\nAnd everything you do\nYeah, they were all yellow\nI came along\nI wrote a song for you\nAnd all the things you do\nAnd it was called 'Yellow'",
          moodTag: 'Celestial',
        },
      ];
      setPlaylist(initial);
      localStorage.setItem('our_universe_playlist_v1', JSON.stringify(initial));
    }
  }, []);

  const savePlaylist = (updated: Song[]) => {
    setPlaylist(updated);
    localStorage.setItem('our_universe_playlist_v1', JSON.stringify(updated));
  };

  // Auto scroll lyrics simulation when playing standard playlist
  useEffect(() => {
    if (!isPlaying || playlist.length === 0 || customMusicUrl) return;
    const interval = setInterval(() => {
      const currentLyrics = playlist[currentSongIndex]?.lyrics?.split('\n') || [];
      setLyricsLineIndex((prev) => (prev < currentLyrics.length - 1 ? prev + 1 : 0));
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying, currentSongIndex, playlist, customMusicUrl]);

  const handleDedicateSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dedicateTitle.trim() || !dedicateArtist.trim()) return;

    const newSong: Song = {
      id: Date.now().toString(),
      title: dedicateTitle,
      artist: dedicateArtist,
      album: 'Dedications Volume 1',
      url: '',
      coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80',
      dedicatedBy: currentUser,
      dedicationMessage: dedicationMsg.trim() || 'A beautiful song for my beautiful world.',
      lyrics: "I dedicate this sweet melody to us...\nHearing this song connects our hearts\nNo matter how far we are separated.",
      moodTag: 'Sweet Dedication',
    };

    const updated = [...playlist, newSong];
    savePlaylist(updated);

    setDedicateTitle('');
    setDedicateArtist('');
    setDedicationMsg('');
    setShowDedicateForm(false);
  };

  const currentSong = playlist[currentSongIndex];

  // --- Movie Night States ---
  const [movieTitle, setMovieTitle] = useState('Howl’s Moving Castle 🏰');
  const [isMoviePlaying, setIsMoviePlaying] = useState(false);
  const [movieProgress, setMovieProgress] = useState(35); // simulated percent
  const [movieChat, setMovieChat] = useState<{ sender: UserType; text: string }[]>([
    { sender: 'hamza', text: 'I love Calcifer so much, he is literally me' },
    { sender: 'anne', text: 'Haha you wish! You are definitely Howl' },
  ]);
  const [movieInput, setMovieInput] = useState('');
  const [floatingEmojis, setFloatingEmojis] = useState<{ id: string; char: string; left: number }[]>([]);

  // Simulated live progress
  useEffect(() => {
    if (!isMoviePlaying) return;
    const interval = setInterval(() => {
      setMovieProgress((prev) => (prev < 100 ? prev + 1 : 0));
    }, 3000);
    return () => clearInterval(interval);
  }, [isMoviePlaying]);

  const sendMovieChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!movieInput.trim()) return;
    setMovieChat([...movieChat, { sender: currentUser, text: movieInput }]);
    setMovieInput('');
  };

  const triggerFloatingEmoji = (emoji: string) => {
    const newEmoji = {
      id: Date.now().toString() + Math.random(),
      char: emoji,
      left: Math.random() * 80 + 10, // random offset percentage
    };
    setFloatingEmojis((prev) => [...prev, newEmoji]);
    setTimeout(() => {
      setFloatingEmojis((prev) => prev.filter((item) => item.id !== newEmoji.id));
    }, 1500);
  };

  // Extract YouTube video ID
  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  // Convert Spotify URL to Embed URL
  const getSpotifyEmbedUrl = (url: string) => {
    if (!url) return null;
    const trimmed = url.trim();
    if (trimmed.includes('open.spotify.com')) {
      if (trimmed.includes('/embed/')) {
        return trimmed;
      }
      return trimmed.replace(
        /open\.spotify\.com\/(track|playlist|album|artist|show|episode)/i,
        'open.spotify.com/embed/$1'
      );
    }
    return null;
  };

  // Convert diverse shared movie/video links to embed sources
  const getVideoEmbedUrl = (url: string) => {
    if (!url) return null;
    const trimmed = url.trim();

    // 1. If it's a full iframe snippet, extract the src attribute
    if (trimmed.startsWith('<iframe') && trimmed.includes('src=')) {
      const match = trimmed.match(/src="([^"]+)"/);
      if (match && match[1]) {
        return match[1];
      }
    }

    // 2. YouTube
    const ytId = getYouTubeId(trimmed);
    if (ytId) {
      return `https://www.youtube.com/embed/${ytId}?autoplay=1&controls=1`;
    }

    // 3. Vimeo
    const vimeoMatch = trimmed.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/);
    if (vimeoMatch && vimeoMatch[1]) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
    }

    // 4. Google Drive
    const gdMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (gdMatch && gdMatch[1]) {
      return `https://docs.google.com/file/d/${gdMatch[1]}/preview`;
    }

    // 5. Dropbox
    if (trimmed.includes('dropbox.com')) {
      if (trimmed.includes('dl=0')) {
        return trimmed.replace('dl=0', 'raw=1');
      }
      if (!trimmed.includes('raw=1')) {
        return trimmed + (trimmed.includes('?') ? '&' : '?') + 'raw=1';
      }
    }

    // 6. DailyMotion
    const dmMatch = trimmed.match(/dailymotion\.com\/video\/([a-zA-Z0-9]+)/);
    if (dmMatch && dmMatch[1]) {
      return `https://www.dailymotion.com/embed/video/${dmMatch[1]}?autoplay=1`;
    }

    // 7. Facebook Video
    const fbMatch = trimmed.match(/facebook\.com\/watch\/\?v=(\d+)/) || trimmed.match(/facebook\.com\/[a-zA-Z0-9._-]+\/videos\/(\d+)/);
    if (fbMatch && fbMatch[1]) {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(trimmed)}&show_text=0`;
    }

    // 8. Direct Video formats -> returns null to use HTML5 video tag fallback
    const isDirectVideo = trimmed.match(/\.(mp4|webm|ogg|mov|m4v|m3u8)(?:\?|$)/i);
    if (isDirectVideo) {
      return null;
    }

    // 9. Standard web link fallback to load in iframe directly
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      return trimmed;
    }

    return null;
  };

  const isMusicYouTube = customMusicUrl ? getYouTubeId(customMusicUrl) : null;
  const isMusicSpotify = customMusicUrl ? getSpotifyEmbedUrl(customMusicUrl) : null;
  const isMovieYouTube = customMovieUrl ? getYouTubeId(customMovieUrl) : null;
  const movieEmbedUrl = customMovieUrl ? getVideoEmbedUrl(customMovieUrl) : null;

  return (
    <div className="space-y-8 pb-16">
      
      {/* Selector tab row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-display font-bold text-3xl text-white">Media Lounge</h2>
          <p className="text-gray-400 text-sm">Listen and watch together. Distance vanishes when experiencing same emotions.</p>
        </div>

        {/* Tab switcher */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10 w-full sm:w-64">
          <button
            onClick={() => setActiveTab('music')}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold font-mono uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'music'
                ? 'bg-gradient-to-r from-gold to-gold-light text-dark-bg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            Music Room
          </button>
          <button
            onClick={() => setActiveTab('movie')}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold font-mono uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'movie'
                ? 'bg-gradient-to-r from-gold to-gold-light text-dark-bg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            Movie Night
          </button>
        </div>
      </div>

      {/* VIEW 1: MUSIC ROOM */}
      {activeTab === 'music' && (
        <div className="space-y-6">
          
          {/* Dynamic Link Pasting form */}
          <div className="glass-card p-6 rounded-[22px] border border-white/10 space-y-4">
            <h4 className="text-xs font-mono uppercase text-gold tracking-widest flex items-center gap-1.5 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
              Paste & Play Custom Music URL
            </h4>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={inputMusicUrl}
                onChange={(e) => setInputMusicUrl(e.target.value)}
                placeholder="Paste any audio stream, MP3 file link, or YouTube URL..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-gold/50"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    if (inputMusicUrl.trim()) {
                      setCustomMusicUrl(inputMusicUrl.trim());
                      setIsPlaying(true);
                    }
                  }}
                  className="px-5 py-3 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold font-mono uppercase tracking-wider text-xs rounded-xl cursor-pointer"
                >
                  Stream Now
                </button>
                {customMusicUrl && (
                  <button
                    onClick={() => {
                      setCustomMusicUrl('');
                      setInputMusicUrl('');
                    }}
                    className="px-4 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/15 text-xs font-mono uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
            <p className="text-[10px] text-gray-500">Supports direct `.mp3`/`.wav` URLs, generic radio/audio streams, or standard YouTube video URLs.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Player Column (2 cols) */}
            <div className="lg:col-span-2 glass-card rounded-[28px] border border-white/10 p-8 flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
              <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

              {/* Dynamic Player Cover / Frame */}
              <div className="w-60 h-60 rounded-[20px] overflow-hidden relative shadow-2xl z-10 flex-shrink-0 bg-black flex items-center justify-center">
                {isMusicSpotify ? (
                  /* Spotify Iframe streaming */
                  <iframe
                    className="w-full h-full rounded-[15px]"
                    src={isMusicSpotify}
                    title="Spotify music player"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                  />
                ) : isMusicYouTube ? (
                  /* YouTube Iframe streaming */
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${isMusicYouTube}?autoplay=1&controls=1`}
                    title="YouTube music player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  /* Standard Image album cover */
                  <>
                    <img
                      src={customMusicUrl ? "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400" : currentSong?.coverUrl}
                      alt="Soundtrack cover"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Music className="w-8 h-8 text-white animate-bounce" />
                    </div>
                  </>
                )}
              </div>

              {/* Content and Controllers */}
              <div className="flex-1 space-y-6 z-10 w-full text-center md:text-left">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono uppercase bg-gold/10 text-gold px-2.5 py-1 rounded-full border border-gold/15 tracking-widest font-bold">
                    {customMusicUrl ? 'Custom Live Stream' : (currentSong?.moodTag || 'Adoration')}
                  </span>
                  <h3 className="font-display font-bold text-3xl text-white pt-2">
                    {customMusicUrl ? 'Pasted Music Stream' : (currentSong?.title || 'Adore You')}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {customMusicUrl ? 'Direct Web Stream' : (currentSong?.artist || 'Harry Styles')}
                  </p>
                </div>

                {/* Dedication details */}
                {!customMusicUrl && currentSong?.dedicatedBy && (
                  <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-xs space-y-1 font-sans text-left relative">
                    <div className="flex justify-between items-center text-[10px] font-mono text-gold uppercase font-bold">
                      <span>DEDICATED BY {currentSong.dedicatedBy.toUpperCase()}</span>
                      <Heart className="w-3.5 h-3.5 text-pink-500 fill-current animate-pulse" />
                    </div>
                    <p className="text-gray-200 italic leading-relaxed">
                      "{currentSong.dedicationMessage}"
                    </p>
                  </div>
                )}

                {/* HTML5 Native Audio player tag for custom web mp3 files */}
                {customMusicUrl && !isMusicYouTube && !isMusicSpotify && (
                  <div className="space-y-2 text-left bg-white/5 p-4 rounded-xl border border-white/5">
                    <p className="text-[10px] font-mono uppercase text-gold font-bold">Native HTML5 audio stream</p>
                    <audio
                      src={customMusicUrl}
                      autoPlay
                      controls
                      className="w-full mt-1.5 focus:outline-none"
                    />
                  </div>
                )}

                {/* Controllers */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full transition-all duration-1000"
                        style={{ width: isPlaying ? '65%' : '15%' }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-gray-500">
                      <span>{isPlaying ? '2:14' : '0:35'}</span>
                      <span>3:45</span>
                    </div>
                  </div>

                  <div className="flex justify-center md:justify-start items-center gap-6 pt-1">
                    <button
                      onClick={() => {
                        if (playlist.length > 0) {
                          setCurrentSongIndex((prev) => (prev > 0 ? prev - 1 : playlist.length - 1));
                          setLyricsLineIndex(0);
                          setCustomMusicUrl('');
                        }
                      }}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <Music className="w-4 h-4 rotate-180" />
                    </button>

                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-4 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-extrabold rounded-full hover:shadow-xl hover:shadow-gold/15 active:scale-95 transition-all cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
                    </button>

                    <button
                      onClick={() => {
                        if (playlist.length > 0) {
                          setCurrentSongIndex((prev) => (prev < playlist.length - 1 ? prev + 1 : 0));
                          setLyricsLineIndex(0);
                          setCustomMusicUrl('');
                        }
                      }}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setShowDedicateForm(true)}
                      className="p-2.5 rounded-xl bg-gold/10 text-gold border border-gold/20 hover:bg-gold/20 transition-all text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      Dedicate
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Scrolling lyrics / dynamic notes */}
            <div className="glass-card rounded-[28px] border border-white/10 p-6 flex flex-col justify-between h-[450px]">
              <h3 className="text-xs font-mono text-gold uppercase tracking-widest flex items-center gap-2 mb-4 font-bold">
                <Sparkles className="w-3.5 h-3.5 animate-spin text-gold" />
                Rolling Dialogue
              </h3>

              <div className="flex-1 overflow-y-auto space-y-4 flex flex-col justify-center pr-1">
                {customMusicUrl ? (
                  <div className="text-center space-y-3 px-4">
                    <Laptop className="w-8 h-8 text-gold mx-auto animate-pulse" />
                    <p className="text-sm font-semibold text-white">Streaming Live Connection</p>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      {isMusicSpotify ? (
                        "Listening via Spotify! Since this is a Spotify stream, you can browse, control, and play tracks directly within the integrated Spotify frame above. Enjoy your beautiful shared waves!"
                      ) : (
                        "You are listening to an external custom audio stream together in Nigeria and the Philippines. Enjoy your beautiful shared waves!"
                      )}
                    </p>
                  </div>
                ) : currentSong?.lyrics ? (
                  currentSong.lyrics.split('\n').map((line, idx) => {
                    const isActive = idx === lyricsLineIndex;
                    return (
                      <motion.p
                        key={idx}
                        animate={isActive ? { scale: 1.05, opacity: 1 } : { scale: 0.95, opacity: 0.35 }}
                        className={`text-center font-serif text-md md:text-lg leading-relaxed ${
                          isActive ? 'text-gold font-semibold drop-shadow-sm' : 'text-gray-300'
                        }`}
                      >
                        {line}
                      </motion.p>
                    );
                  })
                ) : (
                  <p className="text-xs text-gray-500 italic text-center">No lyrics available.</p>
                )}
              </div>

              <p className="text-[10px] text-gray-500 text-center font-mono mt-4">
                Pasted streams control individually; playlist scrolls automatically.
              </p>
            </div>

          </div>

        </div>
      )}

      {/* VIEW 2: MOVIE NIGHT */}
      {activeTab === 'movie' && (
        <div className="space-y-6">
          
          {/* Paste movie form */}
          <div className="glass-card p-6 rounded-[22px] border border-white/10 space-y-4">
            <h4 className="text-xs font-mono uppercase text-gold tracking-widest flex items-center gap-1.5 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
              Paste & Sync Custom Movie / Video URL
            </h4>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={inputMovieTitle}
                onChange={(e) => setInputMovieTitle(e.target.value)}
                placeholder="Movie Title (e.g., Spirited Away 🌸)"
                className="sm:w-1/4 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-gold/50"
              />
              <input
                type="text"
                value={inputMovieUrl}
                onChange={(e) => setInputMovieUrl(e.target.value)}
                placeholder="Paste any share link (YouTube, Vimeo, Google Drive, Dropbox, DailyMotion, Facebook, iframe code, or direct MP4)..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-gold/50"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    if (inputMovieUrl.trim()) {
                      setCustomMovieUrl(inputMovieUrl.trim());
                      if (inputMovieTitle.trim()) {
                        setMovieTitle(inputMovieTitle.trim());
                      } else {
                        setMovieTitle('Pasted Dynamic Broadcast');
                      }
                      setIsMoviePlaying(true);
                    }
                  }}
                  className="px-5 py-3 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold font-mono uppercase tracking-wider text-xs rounded-xl cursor-pointer"
                >
                  Sync Video
                </button>
                {customMovieUrl && (
                  <button
                    onClick={() => {
                      setCustomMovieUrl('');
                      setInputMovieUrl('');
                      setInputMovieTitle('');
                      setMovieTitle('Howl’s Moving Castle 🏰');
                    }}
                    className="px-4 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/15 text-xs font-mono uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed font-sans flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-gold flex-shrink-0" />
              <span>
                <strong>Smart Player Auto-Detection:</strong> Supports YouTube, Vimeo, Google Drive video previews, Dropbox raw, DailyMotion, Facebook Watch, direct high-quality `.mp4` video files, or raw HTML iframe snippets!
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
            
            {/* Cinema view box */}
            <div className="lg:col-span-3 glass-card rounded-[28px] border border-white/10 overflow-hidden flex flex-col justify-between relative bg-black min-h-[480px]">
              
              {/* Header Info */}
              <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex justify-between items-center z-20">
                <div className="flex items-center gap-3">
                  <Video className="w-5 h-5 text-gold" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">{movieTitle}</h3>
                    <p className="text-[10px] text-emerald-400 font-mono">🎥 Synchronised Live Lounge</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {customMovieUrl && (
                    <a
                      href={customMovieUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 hover:bg-gold/15 hover:text-gold text-gray-300 border border-white/10 flex items-center gap-1.5 cursor-pointer transition-all"
                      title="Open shared movie source directly in a new tab"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Source ↗️</span>
                    </a>
                  )}

                  <button
                    onClick={() => setIsMoviePlaying(!isMoviePlaying)}
                    className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider font-bold border cursor-pointer ${
                      isMoviePlaying
                        ? 'bg-red-500/10 text-red-400 border-red-500/20'
                        : 'bg-gold/10 text-gold border-gold/25 hover:bg-gold/20'
                    }`}
                  >
                    {isMoviePlaying ? '⏸️ Pause Sync' : '▶️ Play Sync'}
                  </button>
                </div>
              </div>

              {/* Dynamic Video screen */}
              <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden aspect-video">
                {customMovieUrl ? (
                  movieEmbedUrl ? (
                    /* Iframe movie embed / stream player */
                    <iframe
                      className="absolute inset-0 w-full h-full z-10"
                      src={movieEmbedUrl}
                      title="Cinema stream player"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                      allowFullScreen
                    />
                  ) : (
                    /* Direct HTML5 Video asset stream */
                    <video
                      src={customMovieUrl}
                      autoPlay
                      controls
                      className="absolute inset-0 w-full h-full z-10 bg-black"
                    />
                  )
                ) : (
                  /* Standard simulated watch screen */
                  <>
                    <img
                      src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80"
                      alt="Cinema Screen backdrop"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-60 filter brightness-40 blur-[1px]"
                    />
                    
                    <div className="z-10 text-center space-y-4 px-6">
                      {!isMoviePlaying ? (
                        <div className="p-6 bg-dark-bg/85 backdrop-blur-md rounded-2xl border border-white/10 max-w-xs mx-auto space-y-2">
                          <p className="text-sm font-semibold text-white">Simulcast Lobby Waiting</p>
                          <p className="text-xs text-gray-400 leading-relaxed font-sans">
                            Click Play above to synchronise standard cinematic watch, or paste a custom URL to broadcast.
                          </p>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5 bg-dark-bg/40 backdrop-blur-sm px-4 py-2.5 rounded-full border border-white/5 animate-pulse">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                          <span className="text-xs font-mono tracking-widest text-gold font-bold">WATCHING HOWL SYNCED</span>
                        </div>
                      )}
                    </div>
                  </>
                )}

                {/* Floating Emojis overlay layer */}
                <div className="absolute inset-0 pointer-events-none z-30">
                  <AnimatePresence>
                    {floatingEmojis.map((emo) => (
                      <motion.div
                        key={emo.id}
                        initial={{ y: '100%', opacity: 1, scale: 0.8 }}
                        animate={{ y: '-10%', opacity: 0, scale: 1.5 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        className="absolute text-4xl"
                        style={{ left: `${emo.left}%`, bottom: '15%' }}
                      >
                        {emo.char}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Reactions deck */}
              <div className="p-4 bg-white/5 border-t border-white/10 flex items-center justify-between z-20">
                <span className="text-xs text-gray-400 font-mono">Tap floating overlay feedback:</span>
                <div className="flex gap-2">
                  {['❤️', '⭐', '😂', '🥺', '🎉', '🔥'].map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => triggerFloatingEmoji(emoji)}
                      className="p-2.5 bg-white/5 rounded-xl border border-white/10 hover:bg-gold/10 hover:scale-110 active:scale-95 text-md cursor-pointer transition-all"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Sidebar commentary chat */}
            <div className="glass-card rounded-[28px] border border-white/10 p-4 flex flex-col justify-between h-[450px] lg:h-auto">
              <h3 className="text-xs font-mono text-gold uppercase tracking-widest border-b border-white/10 pb-3 mb-3 flex items-center gap-2 font-bold">
                <Video className="w-4 h-4 text-gold" />
                Lounge Whisper Chat
              </h3>

              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {movieChat.map((chat, idx) => {
                  const isMe = chat.sender === currentUser;
                  return (
                    <div key={idx} className={`space-y-0.5 ${isMe ? 'text-right' : 'text-left'}`}>
                      <span className="capitalize text-[9px] font-mono text-gray-500">{chat.sender}</span>
                      <div
                        className={`p-2.5 rounded-xl text-xs max-w-[85%] inline-block text-left ${
                          isMe ? 'bg-gold text-dark-bg font-semibold' : 'bg-white/5 text-white border border-white/10'
                        }`}
                      >
                        {chat.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={sendMovieChat} className="flex gap-2 border-t border-white/5 pt-3 mt-3">
                <input
                  type="text"
                  value={movieInput}
                  onChange={(e) => setMovieInput(e.target.value)}
                  placeholder="Whisper in cinema..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-gradient-to-r from-gold to-gold-light text-dark-bg rounded-xl font-bold transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

          </div>

        </div>
      )}

      {/* Dedicate Song Modal */}
      {showDedicateForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md glass-card p-8 rounded-[32px] border border-white/10 relative"
          >
            <button
              onClick={() => setShowDedicateForm(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white bg-white/5 p-2 rounded-xl cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-display font-bold text-2xl text-gold mb-2">Dedicate a Soundtrack</h3>
            <p className="text-gray-400 text-xs mb-6 font-sans">Share a song that embodies your feelings for your partner.</p>

            <form onSubmit={handleDedicateSong} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-gold block font-bold">Song Title</label>
                  <input
                    type="text"
                    required
                    value={dedicateTitle}
                    onChange={(e) => setDedicateTitle(e.target.value)}
                    placeholder="e.g., Perfect"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none text-white"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-gold block font-bold">Artist</label>
                  <input
                    type="text"
                    required
                    value={dedicateArtist}
                    onChange={(e) => setDedicateArtist(e.target.value)}
                    placeholder="e.g., Ed Sheeran"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-widest text-gold block font-bold">Your Dedication Message</label>
                <textarea
                  required
                  rows={3}
                  value={dedicationMsg}
                  onChange={(e) => setDedicationMsg(e.target.value)}
                  placeholder="Tell your partner why this song means so much..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm focus:outline-none text-white resize-none font-sans"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold rounded-xl text-xs font-mono uppercase tracking-wider hover:shadow-xl hover:shadow-gold/10 transition-all cursor-pointer"
              >
                Seal Dedication
              </button>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}

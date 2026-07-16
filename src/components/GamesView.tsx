import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles, Gamepad2, ArrowRight, RefreshCw, Star, Heart, HelpCircle, Flame,
  ShieldAlert, Smile, Grid, Columns, Palette, Zap, Users, Award, Compass, Navigation
} from 'lucide-react';
import { UserType } from '../types';

// Import game components
import QuestionsGame from './games/QuestionsGame';
import TruthOrDareGame from './games/TruthOrDareGame';
import NeverHaveIEverGame from './games/NeverHaveIEverGame';
import WouldYouRatherGame from './games/WouldYouRatherGame';
import GuessMeGame from './games/GuessMeGame';
import MemoryGame from './games/MemoryGame';
import TicTacToeGame from './games/TicTacToeGame';
import ConnectFourGame from './games/ConnectFourGame';
import DrawingGame from './games/DrawingGame';
import TypingRaceGame from './games/TypingRaceGame';
import WhoMoreLikelyGame from './games/WhoMoreLikelyGame';
import QuizGame from './games/QuizGame';
import SpinWheelGame from './games/SpinWheelGame';
import DateGeneratorGame from './games/DateGeneratorGame';

interface GamesViewProps {
  currentUser: UserType;
}

interface GameDefinition {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: React.ComponentType<any>;
  color: string;
}

const ARCADE_GAMES: GameDefinition[] = [
  {
    id: 'questions',
    title: 'Our 21 Questions',
    description: 'Draw and flip cards with sweet, deep, nostalgic, and playful questions. Ideal for late-night call topics.',
    category: 'Sweet',
    icon: HelpCircle,
    color: 'from-pink-500/10 to-pink-500/5 text-pink-400 border-pink-500/15'
  },
  {
    id: 'truthordare',
    title: 'Truth or Dare',
    description: 'Playful confessions and silly dares customized for couples. Earn points by completing tasks live.',
    category: 'Fun',
    icon: ShieldAlert,
    color: 'from-blue-500/10 to-blue-500/5 text-blue-400 border-blue-500/15'
  },
  {
    id: 'neverhaveiever',
    title: 'Never Have I Ever',
    description: 'A classic game of confessions. Discover secrets and see if your partner has done things you haven’t.',
    category: 'Confessions',
    icon: Flame,
    color: 'from-purple-500/10 to-purple-500/5 text-purple-400 border-purple-500/15'
  },
  {
    id: 'wouldyourather',
    title: 'Would You Rather',
    description: 'Choose between two intense, funny, or sweet scenarios. See if your choices perfectly match!',
    category: 'Choices',
    icon: Sparkles,
    color: 'from-emerald-500/10 to-emerald-500/5 text-emerald-400 border-emerald-500/15'
  },
  {
    id: 'guessme',
    title: 'Guess Me!',
    description: 'Lock in answers about yourself secretly, and see if your partner can guess what you picked!',
    category: 'Trivia',
    icon: Smile,
    color: 'from-amber-500/10 to-amber-500/5 text-amber-400 border-amber-500/15'
  },
  {
    id: 'memory',
    title: 'Memories Pair Match',
    description: 'Flip cards and pair matching couple items. Win matching boards to unlock custom digital rewards!',
    category: 'Cozy',
    icon: Grid,
    color: 'from-teal-500/10 to-teal-500/5 text-teal-400 border-teal-500/15'
  },
  {
    id: 'tictactoe',
    title: 'Cupid’s Tic-Tac-Toe',
    description: 'Play side-by-side or match wits with our cute, smart Cupid AI Bot. Winner gets a virtual kiss!',
    category: 'Classic',
    icon: Gamepad2,
    color: 'from-orange-500/10 to-orange-500/5 text-orange-400 border-orange-500/15'
  },
  {
    id: 'connectfour',
    title: 'Cupid’s Connect Four',
    description: 'Take turns dropping tokens into the grid. First to align four matching colors in a row wins!',
    category: 'Classic',
    icon: Columns,
    color: 'from-indigo-500/10 to-indigo-500/5 text-indigo-400 border-indigo-500/15'
  },
  {
    id: 'drawing',
    title: 'Shared Canvas',
    description: 'Draw together on a real-time synchronized sketch board. Perfect for doodling or playing Pictionary.',
    category: 'Creative',
    icon: Palette,
    color: 'from-rose-500/10 to-rose-500/5 text-rose-400 border-rose-500/15'
  },
  {
    id: 'typingrace',
    title: 'Typing Race',
    description: 'Race to type sweet relationship messages or romantic poems. Shows real-time words-per-minute speeds.',
    category: 'Speed',
    icon: Zap,
    color: 'from-violet-500/10 to-violet-500/5 text-violet-400 border-violet-500/15'
  },
  {
    id: 'whomorelikely',
    title: "Who's More Likely?",
    description: 'Vote on humorous and sweet couple scenarios. See if you and your partner agree on who fits best!',
    category: 'Cozy',
    icon: Users,
    color: 'from-fuchsia-500/10 to-fuchsia-500/5 text-fuchsia-400 border-fuchsia-500/15'
  },
  {
    id: 'quiz',
    title: 'Relationship Quiz',
    description: 'Answer quiz questions about your anniversary, timezones, and favorite foods. Compare scores live!',
    category: 'Quiz',
    icon: Award,
    color: 'from-cyan-500/10 to-cyan-500/5 text-cyan-400 border-cyan-500/15'
  },
  {
    id: 'spinwheel',
    title: 'Forfeit Spin Wheel',
    description: 'Spin our dynamic golden wheel of forfeits to decide funny, sweet tasks for you or your partner!',
    category: 'Fortune',
    icon: Compass,
    color: 'from-yellow-500/10 to-yellow-500/5 text-yellow-400 border-yellow-500/15'
  },
  {
    id: 'dategenerator',
    title: 'Adventure Date Generator',
    description: 'Let the slot machine reels spin to draft a custom physical or virtual couple date plan itinerary!',
    category: 'Future',
    icon: Navigation,
    color: 'from-lime-500/10 to-lime-500/5 text-lime-400 border-lime-500/15'
  }
];

export default function GamesView({ currentUser }: GamesViewProps) {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [hamzaOnline, setHamzaOnline] = useState(false);
  const [anneOnline, setAnneOnline] = useState(false);

  // Set up real-time WebSockets synchronization
  useEffect(() => {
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
        }
      } catch (err) {
        console.error('Error handling WebSocket message in client:', err);
      }
    });

    setWs(socket);

    return () => {
      socket.close();
    };
  }, [currentUser]);

  const partnerOnline = currentUser === 'hamza' ? anneOnline : hamzaOnline;

  const renderGame = () => {
    const props = { currentUser, ws, partnerOnline, onExit: () => setActiveGame(null) };
    switch (activeGame) {
      case 'questions': return <QuestionsGame {...props} />;
      case 'truthordare': return <TruthOrDareGame {...props} />;
      case 'neverhaveiever': return <NeverHaveIEverGame {...props} />;
      case 'wouldyourather': return <WouldYouRatherGame {...props} />;
      case 'guessme': return <GuessMeGame {...props} />;
      case 'memory': return <MemoryGame {...props} />;
      case 'tictactoe': return <TicTacToeGame {...props} />;
      case 'connectfour': return <ConnectFourGame {...props} />;
      case 'drawing': return <DrawingGame {...props} />;
      case 'typingrace': return <TypingRaceGame {...props} />;
      case 'whomorelikely': return <WhoMoreLikelyGame {...props} />;
      case 'quiz': return <QuizGame {...props} />;
      case 'spinwheel': return <SpinWheelGame {...props} />;
      case 'dategenerator': return <DateGeneratorGame {...props} />;
      default: return null;
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header section with connection presence badges */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/5">
        <div>
          <h2 className="font-display font-bold text-3xl text-white">Relationship Arcade</h2>
          <p className="text-gray-400 text-sm">Playful interactive challenges designed for Hamza and Anne to share laughs and sync memories.</p>
        </div>

        {/* Presence Board */}
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${hamzaOnline ? 'bg-emerald-500 animate-pulse' : 'bg-gray-600'}`} />
            <span className="text-xs font-semibold text-gray-300">Hamza {hamzaOnline && '🟢'}</span>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${anneOnline ? 'bg-emerald-500 animate-pulse' : 'bg-gray-600'}`} />
            <span className="text-xs font-semibold text-gray-300">Anne {anneOnline && '🟢'}</span>
          </div>
        </div>
      </div>

      {!activeGame ? (
        /* Arcade Menu Bento Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARCADE_GAMES.map((game) => {
            const Icon = game.icon;
            return (
              <div
                key={game.id}
                onClick={() => {
                  // If switching games, tell backend to clear any previous state to ensure clean start
                  if (ws && ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({ type: 'get_state', gameId: game.id }));
                  }
                  setActiveGame(game.id);
                }}
                className="glass-card rounded-[28px] p-6 border border-white/10 hover:border-gold/30 hover:shadow-2xl hover:shadow-gold/5 transition-all cursor-pointer group flex flex-col justify-between aspect-[4/3]"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${game.color} flex items-center justify-center border`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex justify-between items-center">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-gold transition-colors">{game.title}</h3>
                    <span className="text-[9px] font-mono uppercase bg-white/5 border border-white/10 text-gray-400 px-2 py-0.5 rounded-full">
                      {game.category}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">{game.description}</p>
                </div>
                <span className="text-[10px] font-mono text-gold uppercase tracking-wider flex items-center gap-1 self-start pt-2">
                  Play Game <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        /* Inside active game frame */
        <div className="glass-card glow-border rounded-[32px] p-8 max-w-2xl mx-auto relative bg-gradient-to-tr from-dark-bg via-[#16121c] to-dark-bg">
          {/* Back button */}
          <button
            onClick={() => {
              // Reset the game's state so players can start fresh next time
              if (ws && ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({ type: 'reset_state', gameId: activeGame }));
              }
              setActiveGame(null);
            }}
            className="absolute top-6 right-6 text-xs font-mono uppercase tracking-widest text-gray-400 hover:text-white bg-white/5 px-3.5 py-1.5 rounded-lg border border-white/5 cursor-pointer hover:bg-white/10 transition-colors"
          >
            Exit Game
          </button>

          <div className="pt-4">
            {renderGame()}
          </div>
        </div>
      )}
    </div>
  );
}

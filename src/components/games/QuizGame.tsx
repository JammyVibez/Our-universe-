import React, { useState, useEffect } from 'react';
import { RefreshCw, Award, CheckCircle2, XCircle } from 'lucide-react';
import { UserType } from '../../types';

interface QuizGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const QUIZ_QUESTIONS = [
  {
    q: 'In which month do Hamza and Anne celebrate their official anniversary? 🗓️',
    options: ['January', 'June', 'September', 'November'],
    correct: 1 // June
  },
  {
    q: 'What is their absolute dream destination for a snowy European adventure? 🏔️',
    options: ['Iceland', 'Norway', 'Austria', 'Switzerland'],
    correct: 3 // Switzerland
  },
  {
    q: 'What is Anne’s absolute favorite comfort hot/iced beverage? ☕',
    options: ['Caramel Macchiato', 'Iced Matcha Latte', 'Ginger Lemon Tea', 'Spiced Chai Latte'],
    correct: 1 // Matcha Latte
  },
  {
    q: 'Which of these is Hamza’s ultimate favorite traditional food? 🍗',
    options: ['Beef Suya', 'Spicy Jollof Rice with plantain', 'Chapman Drink', 'Obudu Pepper Soup'],
    correct: 1 // Jollof Rice
  },
  {
    q: 'What is the beautiful city in the Philippines where Anne currently resides? 🌸',
    options: ['Cebu', 'Davao', 'Manila', 'Baguio'],
    correct: 2 // Manila
  }
];

export default function QuizGame({ currentUser, ws, partnerOnline, onExit }: QuizGameProps) {
  const [index, setIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Sync scores over WebSockets
  const [partnerScore, setPartnerScore] = useState(0);
  const [partnerCompleted, setPartnerCompleted] = useState(false);

  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'quiz' && data.state) {
          const scores = data.state.scores || {};
          const compl = data.state.completed || {};

          const partnerName = currentUser === 'hamza' ? 'anne' : 'hamza';
          setPartnerScore(scores[partnerName] || 0);
          setPartnerCompleted(compl[partnerName] || false);

          setScore(scores[currentUser] || 0);
          setCompleted(compl[currentUser] || false);
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'quiz' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws, currentUser]);

  const sendQuizState = (currentScore: number, isFinished: boolean) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      const scoreMap = {
        [currentUser]: currentScore,
        [currentUser === 'hamza' ? 'anne' : 'hamza']: partnerScore,
      };
      const complMap = {
        [currentUser]: isFinished,
        [currentUser === 'hamza' ? 'anne' : 'hamza']: partnerCompleted,
      };
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'quiz',
        state: { scores: scoreMap, completed: complMap }
      }));
    }
  };

  const handleOptionClick = (optIdx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);

    const isCorrect = optIdx === QUIZ_QUESTIONS[index].correct;
    const nextScore = isCorrect ? score + 1 : score;
    if (isCorrect) setScore(nextScore);

    setTimeout(() => {
      if (index < QUIZ_QUESTIONS.length - 1) {
        setIndex(index + 1);
        setSelectedOpt(null);
      } else {
        setCompleted(true);
        sendQuizState(nextScore, true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setCompleted(false);
    setPartnerScore(0);
    setPartnerCompleted(false);

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'quiz',
        state: { scores: {}, completed: {} }
      }));
    }
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div>
          <h3 className="font-display font-bold text-2xl text-gold">Relationship Trivia</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {partnerOnline ? '🟢 Connected with partner (Compare score live!)' : '💻 Solo Practice'}
          </p>
        </div>
        <div className="text-xs font-mono bg-white/5 px-3 py-1 border border-white/10 rounded-full text-gold">
          Score: {score} / {QUIZ_QUESTIONS.length}
        </div>
      </div>

      {completed ? (
        <div className="w-full max-w-sm mx-auto space-y-6 pt-4">
          <div className="bg-gold/10 p-8 rounded-3xl border border-gold/20 space-y-4 shadow-2xl">
            <Award className="w-14 h-14 text-gold mx-auto animate-bounce" />
            <h4 className="font-display font-bold text-xl text-white">Quiz Completed!</h4>
            <p className="text-xs text-gray-300 font-sans leading-relaxed">
              You scored <span className="text-gold font-bold">{score}/{QUIZ_QUESTIONS.length}</span>!
              Let's see how much your partner knows about your shared universe.
            </p>

            <div className="glass-card rounded-2xl border border-white/10 p-4 flex justify-around items-center text-xs">
              <div>
                <p className="text-[9px] font-mono text-gray-500 uppercase">You</p>
                <p className="text-lg font-bold text-gold">{score} pts</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <p className="text-[9px] font-mono text-gray-500 uppercase">Partner</p>
                <p className="text-lg font-bold text-pink-400">
                  {partnerOnline ? (partnerCompleted ? `${partnerScore} pts` : 'Answering...') : 'Offline'}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={resetQuiz}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold text-xs font-mono uppercase tracking-wider hover:shadow-lg cursor-pointer"
          >
            Play Again
          </button>
        </div>
      ) : (
        <div className="w-full max-w-sm mx-auto space-y-6 pt-2 text-left">
          <div className="rounded-3xl border border-white/10 p-6 bg-black/40 relative">
            <span className="text-[9px] font-mono text-gray-500">QUESTION {index + 1} OF {QUIZ_QUESTIONS.length}</span>
            <p className="font-semibold text-white leading-relaxed text-sm pt-2">
              {QUIZ_QUESTIONS[index].q}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {QUIZ_QUESTIONS[index].options.map((opt, oIdx) => {
              let btnClass = 'border-white/10 bg-white/5 hover:bg-white/10 text-gray-200';
              const isChosen = selectedOpt === oIdx;
              const isCorrect = oIdx === QUIZ_QUESTIONS[index].correct;

              if (selectedOpt !== null) {
                if (isCorrect) {
                  btnClass = 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300';
                } else if (isChosen) {
                  btnClass = 'border-rose-500/50 bg-rose-500/10 text-rose-300';
                } else {
                  btnClass = 'border-white/5 bg-white/5 opacity-50';
                }
              }

              return (
                <button
                  key={oIdx}
                  onClick={() => handleOptionClick(oIdx)}
                  disabled={selectedOpt !== null}
                  className={`w-full p-4 rounded-xl border text-xs font-medium leading-relaxed transition-all text-left flex justify-between items-center cursor-pointer ${btnClass}`}
                >
                  <span>{opt}</span>
                  {selectedOpt !== null && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  {selectedOpt !== null && isChosen && !isCorrect && <XCircle className="w-4 h-4 text-rose-400" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

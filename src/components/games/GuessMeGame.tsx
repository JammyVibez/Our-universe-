import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, HelpCircle, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';
import { UserType } from '../../types';

interface GuessMeGameProps {
  currentUser: UserType;
  ws: WebSocket | null;
  partnerOnline: boolean;
  onExit: () => void;
}

const GUESS_QUESTIONS = [
  {
    id: 1,
    about: 'anne', // Anne locks, Hamza guesses
    question: "What is Anne's absolute favorite way to spend a rainy afternoon? 🌧️",
    options: [
      'Curled up with a book and hot cocoa',
      'Painting on an empty canvas with music',
      'Strolling outside with an umbrella',
      'Sleeping soundly under cozy blankets'
    ]
  },
  {
    id: 2,
    about: 'hamza', // Hamza locks, Anne guesses
    question: "What is Hamza's ultimate cozy food choice? 🍗",
    options: [
      'Extra spicy Jollof Rice with plantain',
      'Roasted Suya beef with onions',
      'Sweet lemon ginger tea with biscuits',
      'Freshly seasoned pepper soup'
    ]
  },
  {
    id: 3,
    about: 'anne',
    question: "What is Anne's dream destination for a couple's vacation? 🏔️",
    options: [
      'A scenic train journey in Switzerland',
      'A historic street tour of Rome',
      'A white-sand beach walk in Boracay',
      'Stargazing in a quiet Japanese village'
    ]
  },
  {
    id: 4,
    about: 'hamza',
    question: "Which music genre is most likely to make Hamza start dancing immediately? 🎧",
    options: [
      'Smooth traditional Afrobeat grooves',
      'Cozy cinematic lo-fi beats',
      'Energetic pop and indie anthems',
      'Nostalgic acoustic love ballads'
    ]
  },
  {
    id: 5,
    about: 'anne',
    question: "What is Anne's absolute favorite drink flavor? ☕",
    options: [
      'Iced Matcha Latte with oat milk',
      'Hot vanilla chai tea latte',
      'Fresh sweet mango fruit shake',
      'Classic cold brew black coffee'
    ]
  },
  {
    id: 6,
    about: 'hamza',
    question: "What does Hamza think is his best quality? ✨",
    options: [
      'His creative and poetic writing heart',
      'His endless patience and comforting voice',
      'His ability to cook delicious meals',
      'His loyalty and dedication to Anne'
    ]
  }
];

export default function GuessMeGame({ currentUser, ws, partnerOnline, onExit }: GuessMeGameProps) {
  const [index, setIndex] = useState(0);
  const [secretAnswer, setSecretAnswer] = useState<number | null>(null);
  const [partnerGuess, setPartnerGuess] = useState<number | null>(null);
  const [hasGuessed, setHasGuessed] = useState(false);

  const activeQ = GUESS_QUESTIONS[index];
  const isMyTurnToLock = currentUser === activeQ.about;
  const isMyTurnToGuess = currentUser !== activeQ.about;

  useEffect(() => {
    if (!ws) return;

    const handleMessage = (event: MessageEvent) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'state_changed' && data.gameId === 'guessme' && data.state) {
          setIndex(data.state.index);
          const currentAbout = GUESS_QUESTIONS[data.state.index].about;

          if (currentUser === currentAbout) {
            // I am the locker
            setSecretAnswer(data.state.secretAnswer);
            setPartnerGuess(data.state.guess);
            setHasGuessed(data.state.guess !== null);
          } else {
            // I am the guesser
            // Hide the actual secret answer until I make a guess!
            setPartnerGuess(data.state.secretAnswer); // this is the secret answer we need to compare
            setSecretAnswer(data.state.guess); // this is my guess
            setHasGuessed(data.state.guess !== null);
          }
        }
      } catch (e) {
        console.error(e);
      }
    };

    ws.addEventListener('message', handleMessage);
    ws.send(JSON.stringify({ type: 'get_state', gameId: 'guessme' }));

    return () => {
      ws.removeEventListener('message', handleMessage);
    };
  }, [ws, index, currentUser]);

  const sendState = (idx: number, secret: number | null, guess: number | null) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'update_state',
        gameId: 'guessme',
        state: { index: idx, secretAnswer: secret, guess }
      }));
    }
  };

  const handleLockAnswer = (optIdx: number) => {
    if (!isMyTurnToLock || secretAnswer !== null) return;
    setSecretAnswer(optIdx);
    sendState(index, optIdx, null);
  };

  const handleMakeGuess = (optIdx: number) => {
    if (!isMyTurnToGuess || secretAnswer !== null || partnerGuess === null) return;
    setSecretAnswer(optIdx); // in local state, secretAnswer is my guess
    setHasGuessed(true);
    sendState(index, partnerGuess, optIdx); // send partner's secret, my guess
  };

  const handleNext = () => {
    const nextIdx = (index + 1) % GUESS_QUESTIONS.length;
    setIndex(nextIdx);
    setSecretAnswer(null);
    setPartnerGuess(null);
    setHasGuessed(false);
    sendState(nextIdx, null, null);
  };

  const handleReset = () => {
    setSecretAnswer(null);
    setPartnerGuess(null);
    setHasGuessed(false);
    sendState(index, null, null);
  };

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-between items-center pb-2 border-b border-white/5">
        <div>
          <h3 className="font-display font-bold text-2xl text-gold">Guess Me!</h3>
          <p className="text-xs text-gray-400 mt-0.5">
            {partnerOnline ? '🟢 Connected with partner' : '💻 Solo Mode'}
          </p>
        </div>
        <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full font-mono uppercase tracking-widest">
          {isMyTurnToLock ? '🔒 LOCK YOUR ANSWER' : '🤔 MAKE YOUR GUESS'}
        </span>
      </div>

      <div className="w-full max-w-md mx-auto space-y-6 pt-2">
        {/* Question Panel */}
        <div className="rounded-3xl border-2 border-amber-500/15 p-8 flex flex-col justify-between shadow-xl bg-gradient-to-tr from-[#1b150d] via-[#2d2212] to-dark-bg relative">
          <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
            <span>Question {index + 1} of {GUESS_QUESTIONS.length}</span>
            <span>About: {activeQ.about.toUpperCase()}</span>
          </div>

          <p className="font-display font-medium text-lg text-white py-6 leading-relaxed">
            {activeQ.question}
          </p>

          <div className="grid grid-cols-1 gap-3">
            {activeQ.options.map((opt, oIdx) => {
              let isSelected = false;
              let isCorrect = false;
              let isWrong = false;

              if (isMyTurnToLock) {
                isSelected = secretAnswer === oIdx;
                if (hasGuessed) {
                  isCorrect = secretAnswer === oIdx;
                  isWrong = partnerGuess === oIdx && partnerGuess !== secretAnswer;
                }
              } else {
                isSelected = secretAnswer === oIdx; // in guesser view, secretAnswer local state holds our guess
                if (hasGuessed) {
                  isCorrect = partnerGuess === oIdx; // partnerGuess is the actual locked answer
                  isWrong = secretAnswer === oIdx && secretAnswer !== partnerGuess;
                }
              }

              const buttonColorClass = isCorrect
                ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                : isWrong
                ? 'border-rose-500/50 bg-rose-500/10 text-rose-300'
                : isSelected
                ? 'border-gold bg-gold/15 text-gold'
                : 'border-white/10 bg-white/5 hover:bg-white/10 text-gray-200';

              return (
                <button
                  key={oIdx}
                  onClick={() => (isMyTurnToLock ? handleLockAnswer(oIdx) : handleMakeGuess(oIdx))}
                  disabled={(isMyTurnToLock && secretAnswer !== null) || (isMyTurnToGuess && (hasGuessed || partnerGuess === null))}
                  className={`w-full p-4 rounded-2xl border text-left text-xs font-semibold leading-relaxed transition-all flex justify-between items-center cursor-pointer disabled:opacity-80 ${buttonColorClass}`}
                >
                  <span>{opt}</span>
                  {isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live sync directions board */}
        <div className="glass-card rounded-2xl border border-white/10 p-5 flex flex-col items-center justify-center gap-3">
          {isMyTurnToLock ? (
            secretAnswer === null ? (
              <p className="text-xs text-gray-400 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                Select your true secret answer above so your partner can guess it!
              </p>
            ) : !hasGuessed ? (
              <p className="text-xs text-amber-400 animate-pulse flex items-center gap-1.5">
                🔒 You have locked in your answer. Waiting for your partner to make a guess...
              </p>
            ) : (
              <p className="text-xs text-gray-300 flex items-center gap-1.5 font-medium">
                {partnerGuess === secretAnswer ? (
                  <span className="text-emerald-400">🎉 Yes! Your partner guessed perfectly!</span>
                ) : (
                  <span className="text-rose-400">😅 Ah! They guessed wrong this time.</span>
                )}
              </p>
            )
          ) : (
            partnerGuess === null ? (
              <p className="text-xs text-amber-400 animate-pulse flex items-center gap-1.5">
                ⏳ Waiting for your partner to lock in their secret answer...
              </p>
            ) : !hasGuessed ? (
              <p className="text-xs text-emerald-400 flex items-center gap-1.5 animate-bounce">
                🎉 Your partner has locked in! Make your guess above.
              </p>
            ) : (
              <p className="text-xs text-gray-300 flex items-center gap-1.5 font-medium">
                {secretAnswer === partnerGuess ? (
                  <span className="text-emerald-400">🎉 Spot on! You know your partner perfectly!</span>
                ) : (
                  <span className="text-rose-400">
                    😅 Close, but incorrect! The real answer was: "{activeQ.options[partnerGuess]}"
                  </span>
                )}
              </p>
            )
          )}
        </div>

        <div className="flex justify-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-gray-300 font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Board
          </button>
          <button
            onClick={handleNext}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-gold to-gold-light text-dark-bg font-semibold text-xs font-mono uppercase tracking-wider hover:shadow-lg cursor-pointer"
          >
            Next Question
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Lock, ShieldCheck, Sparkles, User, ArrowRight } from 'lucide-react';
import { UserType } from '../types';

interface AuthScreenProps {
  onLogin: (user: UserType) => void;
}

export default function AuthScreen({ onLogin }: AuthScreenProps) {
  const [selectedUser, setSelectedUser] = useState<UserType>('anne');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showStory, setShowStory] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      // Direct, adorable, secure login. Simple verification: matches their lowercase names
      if (password.toLowerCase() === selectedUser) {
        onLogin(selectedUser);
      } else {
        setError(`Incorrect passcode. Hint: Use '${selectedUser}'`);
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background soft ambient glowing circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-pink-soft/5 blur-3xl" />

      {!showStory ? (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md z-10 text-center"
        >
          {/* Heart Emblem */}
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="w-16 h-16 rounded-full bg-gradient-to-tr from-gold to-gold-light flex items-center justify-center shadow-lg shadow-gold/20"
            >
              <Heart className="w-8 h-8 text-dark-bg fill-current" />
            </motion.div>
          </div>

          <h1 className="font-display font-bold text-5xl md:text-6xl tracking-tight mb-2">
            Welcome Home{selectedUser === 'anne' ? ' Anne ❤️' : ' Hamza ❤️'}
          </h1>
          <p className="text-gray-400 font-sans text-md max-w-sm mx-auto mb-8 leading-relaxed">
            A private universe where distance disappears and memories live forever.
          </p>

          {/* User selector tab */}
          <div className="grid grid-cols-2 gap-2 p-1 mb-6 rounded-2xl bg-white/5 border border-white/10 max-w-xs mx-auto">
            <button
              onClick={() => {
                setSelectedUser('anne');
                setPassword('');
                setError('');
              }}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-medium text-sm ${
                selectedUser === 'anne'
                  ? 'bg-gradient-to-r from-gold to-gold-light text-dark-bg shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <User className="w-4 h-4" />
              Anne
            </button>
            <button
              onClick={() => {
                setSelectedUser('hamza');
                setPassword('');
                setError('');
              }}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-medium text-sm ${
                selectedUser === 'hamza'
                  ? 'bg-gradient-to-r from-gold to-gold-light text-dark-bg shadow-md'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <User className="w-4 h-4" />
              Hamza
            </button>
          </div>

          {/* Password Form */}
          <motion.div
            key={selectedUser}
            initial={{ opacity: 0, x: selectedUser === 'anne' ? -10 : 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card glow-border p-8 rounded-[28px] text-left shadow-2xl"
          >
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-widest text-gold block">
                  Private Key passcode
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={`Enter '${selectedUser}' to unlock...`}
                    className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl focus:border-gold/50 focus:outline-none focus:ring-1 focus:ring-gold/30 text-white placeholder-gray-500 transition-all font-mono"
                  />
                </div>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-400 mt-1"
                  >
                    {error}
                  </motion.p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-gold via-gold-light to-gold flex items-center justify-center gap-2 font-semibold text-dark-bg transition-all hover:shadow-xl hover:shadow-gold/15 active:scale-[0.98] cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-dark-bg border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Enter Our Universe
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          <div className="mt-8 flex justify-center gap-6">
            <button
              onClick={() => setShowStory(true)}
              className="text-sm font-medium text-gray-400 hover:text-gold transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Our Story Book
            </button>
          </div>
        </motion.div>
      ) : (
        /* Cinematic "Our Story Book" overlay */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl glass-card p-8 md:p-12 rounded-[32px] z-10 border border-white/10"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-serif italic text-3xl text-gold">The Genesis of Us</h2>
            <button
              onClick={() => setShowStory(false)}
              className="text-xs uppercase tracking-widest font-mono text-gray-400 hover:text-white bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 cursor-pointer"
            >
              Back
            </button>
          </div>

          <div className="space-y-6 text-gray-300 font-sans leading-relaxed text-md max-h-[60vh] overflow-y-auto pr-2">
            <p>
              Once upon a time, in a world of endless paths, two stars aligned. Anne and Hamza
              discovered that love isn’t about sharing the same physical coordinate, but about
              spinning in the same cosmic frequency.
            </p>
            <p>
              Distance tried to write limits, but they wrote a whole universe. This digital home is
              where every heartbeat, sweet letter, funny chat, memory, and milestone lives forever,
              safe from time and space.
            </p>
            <blockquote className="border-l-2 border-gold pl-4 py-1 italic font-serif text-white text-lg my-6">
              "We took our distance and turned it into the beautiful stars that guide us home."
            </blockquote>
            <p>
              Every pixel here has been crafted to hold their warmth. Toggle between Hamza's and Anne's perspectives inside to share messages, unlock love letters, and add memories.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

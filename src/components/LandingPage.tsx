import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Compass, ArrowDown, LogIn, Calendar, Star, ChevronDown } from 'lucide-react';

interface LandingPageProps {
  onEnterUniverse: () => void;
}

export default function LandingPage({ onEnterUniverse }: LandingPageProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeStory, setActiveStory] = useState(false);
  const storyRef = useRef<HTMLDivElement>(null);

  // Track mouse coordinates for dynamic subtle parallax shifts
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize values between -0.5 and 0.5
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      setMousePosition({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Story scroll transitions using motion
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"]
  });

  const storyOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const storyScale = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0.95, 1, 1, 0.95]);

  const scrollToStory = () => {
    setActiveStory(true);
    storyRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#07050f] text-white overflow-x-hidden select-none font-sans">
      
      {/* Dynamic Galaxy Background with custom star layers */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Deep starry space texture */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,10,45,0.45)_0%,rgba(5,3,15,1)_100%)]" />
        
        {/* Layer 1: Stars slowly moving */}
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=1000&auto=format&fit=crop&q=80')] mix-blend-screen animate-[pulse_10s_infinite_alternate]" />
        
        {/* Layer 2: Glowing soft Golden Nebula Glows (Parallax) */}
        <div 
          className="absolute inset-0 transition-transform duration-500 ease-out opacity-25"
          style={{
            transform: `translate(${mousePosition.x * 25}px, ${mousePosition.y * 25}px) scale(1.1)`,
            background: 'radial-gradient(circle at 60% 40%, rgba(212,175,55,0.18) 0%, transparent 60%), radial-gradient(circle at 20% 70%, rgba(244,63,94,0.1) 0%, transparent 50%)'
          }}
        />

        {/* Aurora effect overlay */}
        <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-color-dodge filter blur-3xl animate-[pulse_12s_infinite]">
          <div className="absolute top-[-10%] left-[10%] w-[80%] h-[40%] bg-gradient-to-r from-emerald-500/20 via-pink-500/30 to-gold/20 rounded-full rotate-3 transform origin-center animate-[spin_40s_linear_infinite]" />
        </div>

        {/* Soft Golden Glow center element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full filter blur-[120px] pointer-events-none animate-pulse" />

        {/* Luminous soft glowing Moon */}
        <div 
          className="absolute top-[12%] right-[15%] transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`
          }}
        >
          {/* Moon surface & aura */}
          <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-yellow-100 via-amber-50 to-white shadow-[0_0_55px_rgba(255,253,230,0.5)] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-black/5 rounded-full" />
            {/* Crater details */}
            <div className="absolute top-[20%] left-[25%] w-5 h-5 rounded-full bg-amber-100/40 filter blur-[1px]" />
            <div className="absolute top-[55%] left-[45%] w-7 h-7 rounded-full bg-amber-100/40 filter blur-[1px]" />
            <div className="absolute top-[40%] right-[15%] w-4 h-4 rounded-full bg-amber-100/40 filter blur-[1px]" />
          </div>
          <div className="absolute inset-0 rounded-full bg-gold/15 filter blur-lg animate-ping duration-1000" />
        </div>

        {/* Floating animated love particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gold/30 animate-[bounce_8s_infinite]"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 15 + 10}s`,
                opacity: Math.random() * 0.6 + 0.2
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Screen Hero Section */}
      <section className="relative z-10 min-h-screen flex flex-col justify-between items-center text-center px-4 py-12">
        {/* Decorative Top header */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center gap-2 text-gold/60 text-xs font-mono tracking-[0.3em] uppercase pt-4"
        >
          <Compass className="w-4 h-4 animate-spin-slow" />
          Our Sacred Orbit
        </motion.div>

        {/* Center Hero content */}
        <div className="space-y-8 max-w-3xl my-auto">
          {/* Luminous Header frame */}
          <div className="space-y-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{
                transform: `translate(${mousePosition.x * 12}px, ${mousePosition.y * 12}px)`
              }}
              className="relative inline-block"
            >
              <h1 className="font-display font-extrabold text-5xl md:text-8xl leading-tight bg-gradient-to-b from-white via-amber-100 to-amber-200 bg-clip-text text-transparent filter drop-shadow-[0_0_30px_rgba(212,175,55,0.25)]">
                Welcome Home Anne ❤️
              </h1>
              {/* Soft decorative underline spark */}
              <div className="absolute -bottom-2 left-1/4 right-1/4 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-60" />
            </motion.div>

            {/* Subtitle wording */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-gray-400 text-sm md:text-xl font-serif max-w-xl mx-auto leading-relaxed italic"
            >
              A private place where distance disappears and memories live forever.
            </motion.p>
          </div>

          {/* Interactive Portal actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            {/* Primary Enter Portal */}
            <button
              onClick={onEnterUniverse}
              className="group relative px-8 py-4 w-64 rounded-full bg-gradient-to-r from-gold via-amber-400 to-gold text-dark-bg text-sm font-bold font-mono tracking-wider uppercase shadow-[0_0_35px_rgba(212,175,55,0.45)] hover:shadow-[0_0_50px_rgba(212,175,55,0.65)] cursor-pointer overflow-hidden transform active:scale-95 transition-all"
            >
              {/* Sliding overlay sheen */}
              <span className="absolute inset-0 bg-white/25 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="flex items-center justify-center gap-2">
                <LogIn className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                Enter Our Universe
              </span>
            </button>

            {/* Scroll to story trigger */}
            <button
              onClick={scrollToStory}
              className="px-8 py-4 w-64 rounded-full bg-white/5 border border-white/10 text-xs font-semibold font-mono tracking-wider text-gray-300 uppercase hover:bg-white/10 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-gold animate-pulse" />
              Our Story
            </button>
          </motion.div>
        </div>

        {/* Scroll helper */}
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-gray-500 text-[10px] font-mono tracking-widest flex flex-col items-center gap-1.5 cursor-pointer"
          onClick={scrollToStory}
        >
          <span className="uppercase">Scroll to reveal</span>
          <ChevronDown className="w-4 h-4 text-gold" />
        </motion.div>
      </section>

      {/* OUR STORY: IMMERSIVE SCROLL-REVEAL AREA */}
      <div ref={storyRef} className="relative z-10 max-w-5xl mx-auto px-6 py-24 space-y-32">
        <motion.div 
          style={{ opacity: storyOpacity, scale: storyScale }}
          className="space-y-24"
        >
          {/* Header layout */}
          <div className="text-center space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-gold">The Chronicles of Anne & Hamza</span>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-white">Our Constellation</h2>
            <p className="text-gray-400 text-xs max-w-md mx-auto">How two hearts across Nigeria and the Philippines created their own beautiful stellar orbit.</p>
          </div>

          {/* Chronology Step 1: Distance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <span className="text-xs text-gold font-mono tracking-widest uppercase">Chapter I</span>
              <h3 className="font-display font-bold text-2xl md:text-4xl text-white">12,380 Kilometers Apart</h3>
              <p className="text-gray-300 leading-relaxed font-serif text-sm md:text-md italic">
                "They told us that the distance was too vast, that timezones would tear our dialogue. But they didn't know that our hearts beat in perfect synchronization. My sunrise is your sunset, and every clock tic is just a count towards our future together."
              </p>
              <div className="flex gap-4 pt-2">
                <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/5 text-xs font-mono">
                  📍 Lagos, Nigeria
                </div>
                <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/5 text-xs font-mono">
                  📍 Manila, Philippines
                </div>
              </div>
            </div>
            
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-white/10 group shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=600&auto=format&fit=crop&q=80"
                alt="Galaxy space"
                className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-xs text-gold font-mono flex items-center justify-between">
                <span>April 26, 2024</span>
                <span className="animate-pulse">● Connected</span>
              </div>
            </div>
          </div>

          {/* Chronology Step 2: The Portal */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-white/10 group md:order-last shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&auto=format&fit=crop&q=80"
                alt="FaceTime Coffee"
                className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-xs text-gold font-mono flex items-center justify-between">
                <span>Sunset FaceTimes</span>
                <span>My dawn, your twilight ☕</span>
              </div>
            </div>

            <div className="space-y-4 md:text-right md:flex md:flex-col md:items-end">
              <span className="text-xs text-gold font-mono tracking-widest uppercase">Chapter II</span>
              <h3 className="font-display font-bold text-2xl md:text-4xl text-white">Our Shared Sanctuary</h3>
              <p className="text-gray-300 leading-relaxed font-serif text-sm md:text-md italic">
                "We built this space so that no distance could ever stand in our way. Our memories, music, and love letters live here in dynamic eternity, guarded by the stars. Welcome to our private universe."
              </p>
              <button 
                onClick={onEnterUniverse}
                className="w-fit mt-4 px-6 py-2.5 rounded-full bg-gold/15 text-gold border border-gold/20 text-xs font-mono uppercase tracking-wider hover:bg-gold/25 transition-all"
              >
                Enter Portal Now
              </button>
            </div>
          </div>

          {/* Bottom final banner call to action */}
          <div className="glass-card glow-border p-12 rounded-[32px] text-center space-y-6 relative overflow-hidden max-w-3xl mx-auto">
            <div className="absolute top-0 bottom-0 left-0 right-0 opacity-10 bg-[radial-gradient(circle_at_center,#D4AF37_0%,transparent_70%)]" />
            <Heart className="w-8 h-8 text-rose-500 fill-current mx-auto animate-pulse" />
            <h3 className="font-display font-bold text-3xl">Are you ready to explore?</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">Step inside the cosmic cabin, stream songs together, write interactive logs, and leave loving affirmations.</p>
            <button
              onClick={onEnterUniverse}
              className="px-8 py-3.5 bg-gradient-to-r from-gold to-gold-light text-dark-bg font-bold font-mono uppercase tracking-wider text-xs rounded-xl cursor-pointer hover:shadow-xl hover:shadow-gold/20 transition-all active:scale-95"
            >
              Unlock Universe
            </button>
          </div>
        </motion.div>
      </div>

    </div>
  );
}

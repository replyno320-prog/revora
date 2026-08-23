import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SplashAnimationProps {
  onComplete?: () => void;
  onFinish?: () => void;
}

export const SplashAnimation: React.FC<SplashAnimationProps> = ({ onComplete, onFinish }) => {
  const [phase, setPhase] = useState<'intro' | 'glow' | 'fadeout'>('intro');

  const triggerCompletion = () => {
    if (onComplete) onComplete();
    if (onFinish) onFinish();
  };

  useEffect(() => {
    // Phase 1: Logo & text entrance (0 - 600ms)
    const t1 = setTimeout(() => {
      setPhase('glow');
    }, 600);

    // Phase 2: Glow & scale effect (600ms - 1400ms)
    const t2 = setTimeout(() => {
      setPhase('fadeout');
    }, 1400);

    // Phase 3: Transition to Login page (1600ms)
    const t3 = setTimeout(() => {
      triggerCompletion();
    }, 1700);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete, onFinish]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#060913] flex flex-col items-center justify-center select-none overflow-hidden font-sans">
      {/* Ambient background glow */}
      <div 
        className={`absolute w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[#32D7FF]/20 via-[#8B7CFF]/15 to-transparent blur-3xl transition-all duration-1000 ${
          phase === 'glow' ? 'scale-125 opacity-100' : 'scale-90 opacity-40'
        }`} 
      />

      <div className={`relative z-10 flex flex-col items-center text-center transition-all duration-700 ${
        phase === 'fadeout' ? 'opacity-0 scale-95 -translate-y-2' : 'opacity-100 scale-100 translate-y-0'
      }`}>
        {/* Animated Brand Emblem */}
        <div className={`relative mb-6 transition-all duration-700 ${
          phase === 'glow' ? 'scale-110' : 'scale-100'
        }`}>
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#10192e] to-[#0b1120] border-2 border-[#32D7FF]/50 p-4 flex items-center justify-center shadow-[0_0_40px_rgba(50,215,255,0.35)] relative overflow-hidden">
            {/* Shimmer line */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
            
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path
                d="M 20 20 L 55 20 C 72 20 80 32 78 48 C 76 60 66 68 50 68 L 38 68 L 38 80 L 20 80 Z"
                fill="none"
                stroke="#32D7FF"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="drop-shadow-[0_0_8px_rgba(50,215,255,0.8)]"
              />
              <path
                d="M 20 54 Q 35 35 50 48 T 80 40"
                fill="none"
                stroke="#8B7CFF"
                strokeWidth="9"
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_rgba(139,124,255,0.8)]"
              />
              <path
                d="M 52 68 L 78 85"
                stroke="#32D7FF"
                strokeWidth="10"
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_rgba(50,215,255,0.8)]"
              />
            </svg>
          </div>

          {/* Orbiting particle */}
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#61FBD8] shadow-[0_0_12px_#61FBD8] animate-ping" />
        </div>

        {/* Brand Name */}
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2 font-sans flex items-center justify-center gap-2">
          <span>REVORA</span>
          <span className="text-xs font-mono tracking-widest px-2 py-0.5 rounded-full bg-[#8B7CFF]/20 text-[#8B7CFF] border border-[#8B7CFF]/40">
            AI RMS
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-sm md:text-base text-[#32D7FF] font-medium tracking-wide flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#8B7CFF]" />
          <span>Smart Hotel Revenue Optimization</span>
        </p>

        {/* Loading indicator bar */}
        <div className="w-48 h-1 bg-[#182136] rounded-full mt-8 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#32D7FF] via-[#8B7CFF] to-[#61FBD8] rounded-full animate-[progress_1.4s_ease-in-out_forwards]" />
        </div>

        <p className="text-[11px] text-[#869398] mt-3 font-mono">
          Initializing Hospitality Intelligence Engine...
        </p>
      </div>

      {/* Skip button for quick developers/testers */}
      <button
        onClick={triggerCompletion}
        className="absolute bottom-6 right-6 text-xs text-[#869398] hover:text-[#32D7FF] px-3 py-1 rounded bg-[#111827]/60 border border-[#3c494d]/30 transition-colors cursor-pointer"
      >
        Skip &rarr;
      </button>
    </div>
  );
};

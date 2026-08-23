import React from 'react';
import { Phone, FileCode2 } from 'lucide-react';

interface FooterProps {
  onNavigate?: (tab: string) => void;
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, className = '' }) => {
  return (
    <footer className={`w-full border-t border-[#3c494d]/25 bg-[#080c16]/95 backdrop-blur-xl py-7 px-4 sm:px-6 md:px-8 text-xs text-[#869398] mt-auto relative z-10 ${className}`}>
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center space-y-4">
        {/* Top Branding */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-[#32D7FF] to-[#8B7CFF] flex items-center justify-center text-[10px] font-bold text-[#070A12]">
              R
            </div>
            <span className="font-bold text-sm tracking-wider text-white">REVORA</span>
          </div>
          <p className="text-xs text-[#bbc9ce] font-normal">
            Smart Hotel Revenue Optimization
          </p>
        </div>

        {/* Creator Attribution (Exact Required Hierarchy) */}
        <div className="space-y-1 pt-1 border-t border-[#3c494d]/20 w-full max-w-md">
          <p className="text-xs text-[#869398] font-normal tracking-wide">
            Built By PRANAV ZALTE &amp; TEAM
          </p>
          <p className="text-[11px] text-[#5d6b71] font-normal">
            All Rights Reserved © 2026<br className="sm:hidden" /> PRANAV ZALTE &amp; TEAM
          </p>
        </div>

        {/* Bottom Utility Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-[#869398] pt-1">
          {onNavigate && (
            <>
              <button
                onClick={() => onNavigate('helpline')}
                className="text-[#32D7FF] hover:underline flex items-center gap-1 transition-colors cursor-pointer font-medium"
              >
                <Phone className="w-3 h-3" />
                <span>24/7 Helpline: 7387811057 / 9209003249</span>
              </button>
              <span className="text-[#3c494d]">•</span>
              <button
                onClick={() => onNavigate('subscription')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Pricing Plans
              </button>
              <span className="text-[#3c494d]">•</span>
              <button
                onClick={() => onNavigate('prd')}
                className="text-[#8B7CFF] hover:underline transition-colors cursor-pointer"
              >
                PRD Specs
              </button>
              <span className="text-[#3c494d]">•</span>
            </>
          )}
          <span className="flex items-center gap-1.5 text-[#61FBD8] font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#61FBD8] animate-pulse" />
            <span>IST Live (Asia/Kolkata)</span>
          </span>
        </div>
      </div>
    </footer>
  );
};


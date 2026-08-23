import React from 'react';
import { LayoutDashboard, TrendingUp, Sparkles, FileText } from 'lucide-react';

interface MobileNavProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, onNavigate }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pricing', label: 'Pricing Ops', icon: TrendingUp },
    { id: 'ai-che', label: 'AI Chat', icon: Sparkles },
    { id: 'prd', label: 'PRD Docs', icon: FileText },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#10131c]/95 backdrop-blur-2xl border-t border-[#3c494d]/30 px-3 py-2 flex justify-around items-center shadow-[0_-8px_30px_rgba(0,0,0,0.7)]">
      {tabs.map((t) => {
        const Icon = t.icon;
        const isActive = activeTab === t.id;

        return (
          <button
            key={t.id}
            onClick={() => onNavigate(t.id)}
            className={`flex flex-col items-center justify-center px-3 py-1 rounded-xl transition-all duration-200 cursor-pointer ${
              isActive
                ? 'text-[#32D7FF] bg-[#32D7FF]/10 scale-105'
                : 'text-[#bbc9ce] hover:text-[#32D7FF]'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
            <span className="text-[10px] font-semibold mt-1">{t.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

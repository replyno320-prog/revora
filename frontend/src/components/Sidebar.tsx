import React from 'react';
import { 
  LayoutDashboard, 
  BedDouble, 
  TrendingUp, 
  Radio, 
  CalendarCheck, 
  Users2, 
  BarChart3, 
  ListTodo, 
  Sparkles, 
  FileCode2,
  Building2,
  Headphones,
  Settings
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  userRole?: UserRole;
  pendingTasksCount?: number;
  hasParityAlert?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onNavigate,
  userRole = 'revenue_manager',
  pendingTasksCount = 3,
  hasParityAlert = true,
}) => {
  const navItems = [
    {
      id: 'dashboard',
      label: 'Executive Intelligence',
      sublabel: 'Live Telemetry & KPIs',
      icon: LayoutDashboard,
    },
    {
      id: 'hotels',
      label: 'Nashik Properties',
      sublabel: 'Multi-Hotel Directory',
      icon: Building2,
      badge: '5 HOTELS',
    },
    {
      id: 'pricing',
      label: 'Rooms & Pricing',
      sublabel: 'Rate Ops & Yield Mgmt',
      icon: BedDouble,
      badge: 'AI LIVE',
      highlight: true,
    },
    {
      id: 'forecast',
      label: 'Demand Forecast',
      sublabel: '7-Day Predictive Curve',
      icon: TrendingUp,
    },
    {
      id: 'analytics',
      label: 'Revenue Analytics',
      sublabel: 'Trends & Comp-Set Mix',
      icon: BarChart3,
    },
    {
      id: 'competitors',
      label: 'Market Pulse',
      sublabel: 'Comp-Set & Parity Radar',
      icon: Radio,
      alert: hasParityAlert,
    },
    {
      id: 'ai-che',
      label: 'RevAI Assistant',
      sublabel: 'AI Revenue Recommendations',
      icon: Sparkles,
      aiGlow: true,
      badge: 'RevAI',
    },
    {
      id: 'subscription',
      label: 'Subscription Plans',
      sublabel: 'Basic (₹1,599) & Pro (₹3,500)',
      icon: Building2,
    },
    {
      id: 'bookings',
      label: 'Bookings Ledger',
      sublabel: 'Multi-Channel Stream',
      icon: CalendarCheck,
    },
    {
      id: 'customers',
      label: 'Customer Cohorts',
      sublabel: 'Guest Mix & Wine Tourism',
      icon: Users2,
    },
    {
      id: 'tasks',
      label: 'Revenue Actions',
      sublabel: 'Priority Yield To-Dos',
      icon: ListTodo,
      count: pendingTasksCount,
    },
    {
      id: 'helpline',
      label: 'Support & Helpline',
      sublabel: 'Tech (7387811057) & Mgmt',
      icon: Headphones,
      highlightPhone: true,
    },
    {
      id: 'settings',
      label: 'Engine Settings',
      sublabel: 'Guardrails & Parity Alerts',
      icon: Settings,
    },
    {
      id: 'prd',
      label: 'PRD Specifications',
      sublabel: '41 Sections & System Specs',
      icon: FileCode2,
    },
  ];

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-16 bottom-0 w-64 bg-[#090d18]/95 border-r border-[#3c494d]/25 z-40 backdrop-blur-xl select-none overflow-y-auto font-sans">
      {/* Cluster Indicator */}
      <div className="px-4 py-3 border-b border-[#3c494d]/20 bg-[#0e1322]/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#32D7FF] shadow-[0_0_8px_#32D7FF]" />
            <span className="text-xs font-bold text-white tracking-tight capitalize font-sans">
              {userRole.replace('_', ' ')}
            </span>
          </div>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#32D7FF]/10 text-[#32D7FF] border border-[#32D7FF]/30 font-semibold">
            Nashik Cluster
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-2.5 py-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all duration-200 group cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#32D7FF]/20 via-[#32D7FF]/10 to-transparent text-white border-l-4 border-[#32D7FF] shadow-sm'
                  : 'text-[#bbc9ce] hover:text-white hover:bg-[#141b2b]/60'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`p-1.5 rounded-lg transition-colors ${
                    isActive
                      ? 'text-[#32D7FF] bg-[#32D7FF]/15'
                      : item.aiGlow
                      ? 'text-[#8B7CFF] group-hover:text-white group-hover:bg-[#8B7CFF]/20'
                      : item.highlightPhone
                      ? 'text-[#61FBD8] group-hover:bg-[#61FBD8]/15'
                      : 'text-[#869398] group-hover:text-[#32D7FF]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <div
                    className={`text-xs font-bold truncate ${
                      isActive
                        ? 'text-white'
                        : item.aiGlow
                        ? 'text-[#c7bfff]'
                        : item.highlightPhone
                        ? 'text-[#61FBD8]'
                        : 'text-[#e0e2ee]'
                    }`}
                  >
                    {item.label}
                  </div>
                  <div className="text-[10px] text-[#869398] truncate">{item.sublabel}</div>
                </div>
              </div>

              {/* Badges / Indicators */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                {item.badge && (
                  <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#32D7FF]/15 text-[#32D7FF] border border-[#32D7FF]/30">
                    {item.badge}
                  </span>
                )}
                {item.alert && (
                  <span className="w-2 h-2 rounded-full bg-[#ffb4ab] shadow-[0_0_8px_#ffb4ab]" title="Rate Parity Alert" />
                )}
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[#3c494d]/40 text-[#e0e2ee]">
                    {item.count}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </nav>

      {/* Helpline shortcut widget in Sidebar */}
      <div className="p-3 border-t border-[#3c494d]/20 bg-[#060913]">
        <div 
          onClick={() => onNavigate('helpline')}
          className="p-2.5 rounded-xl bg-[#111827] border border-[#32D7FF]/30 hover:border-[#32D7FF] cursor-pointer transition-all text-left"
        >
          <div className="flex items-center justify-between text-[11px] font-bold text-white mb-1">
            <span className="flex items-center gap-1 text-[#32D7FF]">
              <Headphones className="w-3.5 h-3.5" />
              <span>Priority Helpline</span>
            </span>
            <span className="w-2 h-2 rounded-full bg-[#61FBD8] animate-pulse" />
          </div>
          <div className="text-[10px] text-[#bbc9ce] font-mono">
            Tech: <strong>7387811057</strong>
          </div>
          <div className="text-[10px] text-[#bbc9ce] font-mono">
            Mgmt: <strong>9209003249</strong>
          </div>
        </div>
      </div>
    </aside>
  );
};

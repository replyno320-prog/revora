import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BackgroundShader } from './components/BackgroundShader';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { Footer } from './components/Footer';
import { SplashAnimation } from './components/SplashAnimation';
import { LoginPage } from './components/LoginPage';

// View Modules
import { DashboardView } from './components/DashboardView';
import { HotelsView } from './components/HotelsView';
import { RoomsPricingView } from './components/RoomsPricingView';
import { DemandForecastView } from './components/DemandForecastView';
import { AnalyticsView } from './components/AnalyticsView';
import { CompetitorAnalysisView } from './components/CompetitorAnalysisView';
import { BookingsView } from './components/BookingsView';
import { CustomerAnalyticsView } from './components/CustomerAnalyticsView';
import { ReportsView } from './components/ReportsView';
import { TasksView } from './components/TasksView';
import { AICheChatView } from './components/AICheChatView';
import { HelplineView } from './components/HelplineView';
import { SettingsView } from './components/SettingsView';
import { SubscriptionDemoView } from './components/SubscriptionDemoView';
import { PRDViewer } from './components/PRDViewer';
import { AuthModal } from './components/AuthModal';
import { RoomAnalysisModal } from './components/RoomAnalysisModal';
import { RevAIChatbot } from './components/RevAIChatbot';

import { 
  HOTEL_PROPERTIES, 
  INITIAL_KPIS, 
  INITIAL_ROOMS, 
  INITIAL_FORECAST, 
  INITIAL_COMPETITORS, 
  INITIAL_BOOKINGS, 
  INITIAL_TASKS, 
  INITIAL_AI_MESSAGES,
  getHotelDataset
} from './data/mockData';
import { 
  User, 
  HotelProperty, 
  RevenueKPIs, 
  RoomTypeData, 
  DemandForecastDay, 
  CompetitorProperty, 
  BookingRecord, 
  RevenueTask, 
  AIChatMessage 
} from './types';

export default function App() {
  // Authentication & Splash Workflow State
  const [authStatus, setAuthStatus] = useState<'splash' | 'logged_out' | 'logged_in'>('splash');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [loginTimestamp, setLoginTimestamp] = useState<string>('');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Property & Currency State
  const [hotels, setHotels] = useState<HotelProperty[]>(HOTEL_PROPERTIES);
  const [activeHotel, setActiveHotel] = useState<HotelProperty>(HOTEL_PROPERTIES[0]);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Dynamic Hotel Telemetry Data
  const [kpis, setKpis] = useState<RevenueKPIs>(INITIAL_KPIS);
  const [rooms, setRooms] = useState<RoomTypeData[]>(INITIAL_ROOMS);
  const [forecast, setForecast] = useState<DemandForecastDay[]>(INITIAL_FORECAST);
  const [competitors, setCompetitors] = useState<CompetitorProperty[]>(INITIAL_COMPETITORS);
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);
  const [tasks, setTasks] = useState<RevenueTask[]>(INITIAL_TASKS);
  const [aiMessages, setAiMessages] = useState<AIChatMessage[]>(INITIAL_AI_MESSAGES);
  const [aiLoading, setAiLoading] = useState(false);

  // Selected Room for Modal Analysis
  const [analysisRoom, setAnalysisRoom] = useState<RoomTypeData | null>(null);

  // Splash animation completes -> transitions to Login Page
  const handleSplashFinish = () => {
    // Check if there was an active saved session
    const storedToken = localStorage.getItem('revora_session_token');
    const storedUser = localStorage.getItem('revora_user');
    if (storedToken && storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setCurrentUser(parsed);
        setSessionToken(storedToken);
        setAuthStatus('logged_in');
        return;
      } catch (e) {
        // proceed to login
      }
    }
    setAuthStatus('logged_out');
  };

  // Login handler
  const handleLoginSuccess = (user: User, token: string) => {
    setCurrentUser(user);
    setSessionToken(token);
    setAuthStatus('logged_in');
    
    // Record login timestamp in IST
    const now = new Date();
    const istTime = now.toLocaleTimeString('en-US', {
      timeZone: 'Asia/Kolkata',
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setLoginTimestamp(`${istTime} IST`);

    localStorage.setItem('revora_session_token', token);
    localStorage.setItem('revora_user', JSON.stringify(user));
  };

  // Logout handler
  const handleLogout = async () => {
    if (sessionToken) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${sessionToken}` },
        });
      } catch (err) {
        // ignore
      }
    }
    setCurrentUser(null);
    setSessionToken(null);
    localStorage.removeItem('revora_session_token');
    localStorage.removeItem('revora_user');
    setAuthStatus('logged_out');
    setActiveTab('dashboard');
  };

  const handleToggleCurrency = () => {
    setCurrency((prev) => (prev === 'INR' ? 'USD' : 'INR'));
  };

  // Switch hotel and load corresponding mock dataset
  const handleSelectHotel = (hotel: HotelProperty) => {
    setActiveHotel(hotel);
    const dataset = getHotelDataset(hotel.id);
    setKpis(dataset.kpis);
    setRooms(dataset.rooms);
    setForecast(dataset.forecast);
    setCompetitors(dataset.competitors);
    setBookings(dataset.bookings);
    setTasks(dataset.tasks);
  };

  // Pricing Actions: Apply Single Room Rate
  const handleApplySinglePrice = (roomId: string) => {
    setRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              currentPrice: r.recommendedPrice,
            }
          : r
      )
    );

    // Boost projected RevPAR & Revenue
    setKpis((prev) => ({
      ...prev,
      revpar: Math.round(prev.revpar * 1.04),
      totalRevenue: Math.round(prev.totalRevenue + 18500),
    }));
  };

  // Pricing Actions: Apply All AI Rates
  const handleApplyAllPrices = () => {
    setRooms((prev) =>
      prev.map((r) => ({
        ...r,
        currentPrice: r.recommendedPrice,
      }))
    );

    setKpis((prev) => ({
      ...prev,
      revpar: Math.round(prev.revpar * 1.12),
      totalRevenue: Math.round(prev.totalRevenue + 42000),
      adr: Math.round(prev.adr * 1.08),
    }));
  };

  // Task Actions
  const handleToggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              completed: !t.completed,
              completedAt: !t.completed ? new Date().toISOString() : undefined,
            }
          : t
      )
    );
  };

  const handleAddTask = (newTaskData: Omit<RevenueTask, 'id' | 'createdAt'>) => {
    const newTask: RevenueTask = {
      ...newTaskData,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // AI Che Chat Interaction with Server-Side Gemini API
  const handleSendAIMessage = async (text: string) => {
    const userMessage: AIChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text,
      timestamp: new Date().toISOString(),
    };

    setAiMessages((prev) => [...prev, userMessage]);
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          context: {
            hotel: activeHotel,
            kpis,
            rooms: rooms.map((r) => ({
              name: r.name,
              category: r.category,
              currentPrice: r.currentPrice,
              recommendedPrice: r.recommendedPrice,
              occupancyPercent: r.occupancyPercent,
            })),
            compSet: competitors.map((c) => ({
              name: c.name,
              standardRate: c.standardRate,
              deluxeRate: c.deluxeRate,
              parityViolation: c.parityViolation,
            })),
          },
        }),
      });

      const data = await res.json();

      const botMessage: AIChatMessage = {
        id: `msg-bot-${Date.now()}`,
        role: 'assistant',
        text: data.reply || 'Revenue telemetry processed.',
        timestamp: new Date().toISOString(),
        source: data.source,
      };

      setAiMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      const fallbackMessage: AIChatMessage = {
        id: `msg-bot-${Date.now()}`,
        role: 'assistant',
        text: `### AI Revenue Intelligence for ${activeHotel.name}\n\nBased on real-time Nashik cluster telemetry, holding a **+16% surge rate on Standard & Deluxe Rooms** captures maximum compression yield during the upcoming Sula Wine Harvest weekend while maintaining 100% rate parity.`,
        timestamp: new Date().toISOString(),
        source: 'heuristic-engine',
      };
      setAiMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setAiLoading(false);
    }
  };

  // Reset Sandbox Data
  const handleResetSandbox = () => {
    const dataset = getHotelDataset(activeHotel.id);
    setKpis(dataset.kpis);
    setRooms(dataset.rooms);
    setForecast(dataset.forecast);
    setCompetitors(dataset.competitors);
    setBookings(dataset.bookings);
    setTasks(dataset.tasks);
  };

  // Scroll to top on activeTab transition for smooth page experience
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  const pendingTasksCount = tasks.filter((t) => !t.completed).length;

  // 1. Initial Splash Animation Screen
  if (authStatus === 'splash') {
    return <SplashAnimation onComplete={handleSplashFinish} onFinish={handleSplashFinish} />;
  }

  // 2. Unauthenticated -> Login Page (Must NOT be bypassed)
  if (authStatus === 'logged_out' || !currentUser) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  // 3. Authenticated -> Full REVORA Revenue Optimization Platform
  return (
    <div className="min-h-screen text-[#e0e2ee] font-sans antialiased relative selection:bg-[#32D7FF]/30 selection:text-white bg-[#070A12] flex flex-col justify-between">
      {/* Dynamic Atmospheric Background Shader Canvas */}
      <BackgroundShader />

      {/* Top Fixed Header with Live IST Clock & Seamless Logo Navigation */}
      <Header
        user={currentUser}
        hotels={hotels}
        activeHotel={activeHotel}
        onSelectHotel={handleSelectHotel}
        currency={currency}
        onToggleCurrency={handleToggleCurrency}
        activeTab={activeTab}
        onNavigate={setActiveTab}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        hasParityAlert={true}
      />

      {/* Desktop Fixed Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        onNavigate={setActiveTab}
        userRole={currentUser?.role}
        pendingTasksCount={pendingTasksCount}
        hasParityAlert={true}
      />

      {/* Main Content Workspace (Responsive Grid System) */}
      <main className="md:pl-64 pt-20 px-3 sm:px-6 md:px-8 max-w-7xl mx-auto w-full flex-1">
        {/* Executive Intelligence Dashboard */}
        {activeTab === 'dashboard' && (
          <DashboardView
            kpis={kpis}
            rooms={rooms}
            activeHotel={activeHotel}
            user={currentUser}
            currency={currency}
            onNavigate={setActiveTab}
            onApplyRecommendation={handleApplyAllPrices}
            onOpenRoomAnalysis={setAnalysisRoom}
          />
        )}

        {/* Nashik Properties Directory */}
        {activeTab === 'hotels' && (
          <HotelsView
            hotels={hotels}
            activeHotel={activeHotel}
            onSelectHotel={handleSelectHotel}
            onBack={() => setActiveTab('dashboard')}
            onNavigate={setActiveTab}
            currency={currency}
          />
        )}

        {/* Rooms & Dynamic Rate Pricing */}
        {activeTab === 'pricing' && (
          <RoomsPricingView
            rooms={rooms}
            activeHotel={activeHotel}
            currency={currency}
            onApplyPrice={handleApplySinglePrice}
            onApplyAllPrices={handleApplyAllPrices}
            onOpenAnalysis={setAnalysisRoom}
            onBack={() => setActiveTab('dashboard')}
            onNavigate={setActiveTab}
          />
        )}

        {/* 7-Day Predictive Demand Forecast */}
        {activeTab === 'forecast' && (
          <DemandForecastView
            forecast={forecast}
            activeHotel={activeHotel}
            currency={currency}
            onBack={() => setActiveTab('dashboard')}
            onNavigate={setActiveTab}
          />
        )}

        {/* Deep Revenue & Channel Analytics */}
        {activeTab === 'analytics' && (
          <AnalyticsView
            onBack={() => setActiveTab('dashboard')}
            activeHotel={activeHotel}
            kpis={kpis}
            currency={currency}
          />
        )}

        {/* Competitor Radar & Rate Parity */}
        {activeTab === 'competitors' && (
          <CompetitorAnalysisView
            competitors={competitors}
            activeHotel={activeHotel}
            currency={currency}
            onBack={() => setActiveTab('dashboard')}
            onNavigate={setActiveTab}
          />
        )}

        {/* Bookings Ledger Stream */}
        {activeTab === 'bookings' && (
          <BookingsView
            bookings={bookings}
            activeHotel={activeHotel}
            currency={currency}
            onBack={() => setActiveTab('dashboard')}
            onNavigate={setActiveTab}
          />
        )}

        {/* Customer Cohorts & Guest Segmentation */}
        {activeTab === 'customers' && (
          <CustomerAnalyticsView
            activeHotel={activeHotel}
            currency={currency}
            onBack={() => setActiveTab('dashboard')}
            onNavigate={setActiveTab}
          />
        )}

        {/* Revenue Action Queue (Tasks) */}
        {activeTab === 'tasks' && (
          <TasksView
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onAddTask={handleAddTask}
            onBack={() => setActiveTab('dashboard')}
            onNavigate={setActiveTab}
          />
        )}

        {/* Reports & PDF Export */}
        {activeTab === 'reports' && (
          <ReportsView
            kpis={kpis}
            rooms={rooms}
            activeHotel={activeHotel}
            currency={currency}
            onBack={() => setActiveTab('dashboard')}
            onNavigate={setActiveTab}
          />
        )}

        {/* Gemini 3.7 AI Che Strategist */}
        {activeTab === 'ai-che' && (
          <AICheChatView
            messages={aiMessages}
            onSendMessage={handleSendAIMessage}
            isLoading={aiLoading}
            kpis={kpis}
            rooms={rooms}
            activeHotel={activeHotel}
            user={currentUser}
            onBack={() => setActiveTab('dashboard')}
            onNavigate={setActiveTab}
          />
        )}

        {/* 24/7 Technical & Management Helpline */}
        {activeTab === 'helpline' && (
          <HelplineView 
            onBack={() => setActiveTab('dashboard')} 
            activeHotel={activeHotel}
          />
        )}

        {/* Pricing Engine & Automation Settings */}
        {activeTab === 'settings' && (
          <SettingsView
            onBack={() => setActiveTab('dashboard')}
            user={currentUser}
            activeHotel={activeHotel}
            currency={currency}
            onToggleCurrency={handleToggleCurrency}
          />
        )}

        {/* Subscription & Multi-Tier Demo */}
        {activeTab === 'subscription' && (
          <SubscriptionDemoView
            user={currentUser}
            activeHotel={activeHotel}
            onResetDemoData={handleResetSandbox}
          />
        )}

        {/* Full 41-Section PRD Specification */}
        {activeTab === 'prd' && (
          <PRDViewer onBack={() => setActiveTab('dashboard')} />
        )}
      </main>

      {/* Global Footer (Visible on all logged-in views with attribution & support) */}
      <Footer onNavigate={setActiveTab} />

      {/* Mobile Bottom Navigation */}
      <MobileNav activeTab={activeTab} onNavigate={setActiveTab} />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Room Elasticity Breakdown Modal */}
      <RoomAnalysisModal
        room={analysisRoom}
        kpis={kpis}
        activeHotel={activeHotel}
        currency={currency}
        onClose={() => setAnalysisRoom(null)}
        onApplyRate={handleApplySinglePrice}
      />

      {/* Floating RevAI Revenue Assistant Chatbot */}
      <RevAIChatbot
        activeHotel={activeHotel}
        hotels={hotels}
        kpis={kpis}
        rooms={rooms}
        forecast={forecast}
        competitors={competitors}
        onNavigate={setActiveTab}
        onApplyPriceRecommendation={handleApplyAllPrices}
      />
    </div>
  );
}

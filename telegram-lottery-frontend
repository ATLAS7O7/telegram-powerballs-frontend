import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, 
  Gift, 
  Users, 
  History, 
  Zap, 
  Trophy, 
  Sparkles, 
  Ticket, 
  Wallet, 
  Plus,
  Copy, 
  Share2, 
  CheckCircle2, 
  Flame, 
  Snowflake,
  Star,
  Clock,
  Coins,
  ChevronRight,
  ShieldCheck,
  Play,
  RotateCcw
} from 'lucide-react';

/**
 * CHRISTMAS EDITION TELEGRAM MINI APP - POWERBALLS & RUB ONE OUT SCRATCHERS
 * Single-file React component with Tailwind CSS & HTML5 Canvas scratching.
 */

// Asset Placeholders representing the user's uploaded images
const ASSETS = {
  POWERBALLS_COVER: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=800&q=80", // Photo 3 (IMG_1558)
  RUB_ONE_OUT_BANNER: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=800&q=80", // Photo 4 (IMG_1582)
  SCRATCH_REF: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80" // Photo 5 (IMG_1549)
};

// 4 Custom Scratch-off Tiers
const SCRATCH_TIERS = [
  {
    id: 'just-the-tip',
    title: 'Just the Tip',
    price: 1,
    gems: 100,
    maxWin: 100,
    bgGradient: 'from-amber-600 via-yellow-500 to-amber-700',
    topColor: '#d97706',
    winOdds: '1 in 3 Win Rate',
    prizes: [0, 0, 1, 2, 5, 10, 50, 100]
  },
  {
    id: 'lucky-nuts',
    title: 'Lucky Nuts',
    price: 5,
    gems: 500,
    maxWin: 500,
    bgGradient: 'from-emerald-600 via-teal-500 to-emerald-800',
    topColor: '#059669',
    winOdds: '1 in 2.5 Win Rate',
    prizes: [0, 0, 2, 5, 15, 50, 100, 500]
  },
  {
    id: 'fingernail-frenzy',
    title: 'Fingernail Frenzy',
    price: 10,
    gems: 1000,
    maxWin: 2500,
    bgGradient: 'from-blue-600 via-indigo-500 to-purple-800',
    topColor: '#2563eb',
    winOdds: '1 in 2 Win Rate',
    prizes: [0, 5, 10, 25, 100, 250, 1000, 2500]
  },
  {
    id: 'balls-deep',
    title: 'Balls Deep',
    price: 20,
    gems: 2000,
    maxWin: 10000,
    bgGradient: 'from-rose-600 via-red-500 to-red-800',
    topColor: '#dc2626',
    winOdds: '1 in 1.8 Win Rate',
    prizes: [0, 10, 20, 50, 200, 1000, 5000, 10000]
  }
];

// Randomized Canvas Art Schemes for Photo 5 aesthetics
const RANDOM_CANVAS_PATTERNS = [
  { name: 'Candy Spiral', bg: '#7f1d1d', accent: '#fef08a', pattern: 'dots' },
  { name: 'Golden Festive', bg: '#78350f', accent: '#fde047', pattern: 'stripes' },
  { name: 'Emerald Sparkle', bg: '#064e3b', accent: '#6ee7b7', pattern: 'grid' },
  { name: 'Midnight Xmas', bg: '#1e1b4b', accent: '#93c5fd', pattern: 'snow' }
];

export default function App() {
  // Navigation State - Default to 'home' as requested
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'rewards' | 'invite' | 'history' | 'earn'

  // User & Economy State
  const [tgUser, setTgUser] = useState(null);
  const [balance, setBalance] = useState(2500); // Starter virtual Gems / points
  const [toast, setToast] = useState(null);

  // PowerBall Lotteries State (3-Hourly, Daily 5PM, Weekly 5PM Friday)
  const [activePowerballModal, setActivePowerballModal] = useState(null); // null | 'hourly' | 'daily' | 'weekly'
  const [selectedMains, setSelectedMains] = useState([]);
  const [selectedPowerball, setSelectedPowerball] = useState(null);

  // Purchased Tickets & Transaction Ledger
  const [tickets, setTickets] = useState([]);
  const [scratchHistory, setScratchHistory] = useState([]);

  // Active Scratch Card Game State
  const [activeScratcher, setActiveScratcher] = useState(null);
  const [currentScratchCard, setCurrentScratchCard] = useState(null);
  const [scratchedPercent, setScratchedPercent] = useState(0);
  const [cardRevealed, setCardRevealed] = useState(false);
  const canvasRef = useRef(null);
  const isScratchingRef = useRef(false);

  // Rewards & Earn Tasks State
  const [streakDays, setStreakDays] = useState([true, true, true, false, false, false, false]);
  const [completedTasks, setCompletedTasks] = useState([]);

  // Countdown Timers
  const [hourlyTimer, setHourlyTimer] = useState(7420); // ~2 hours left
  const [dailyTimer, setDailyTimer] = useState(28800);  // 8 hours to 5 PM
  const [weeklyTimer, setWeeklyTimer] = useState(216000); // 2.5 days to Friday 5 PM

  // Initialize Telegram WebApp API
  useEffect(() => {
    if (window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
      if (tg.initDataUnsafe?.user) {
        setTgUser(tg.initDataUnsafe.user);
      }
    }

    // Timer Ticker
    const timer = setInterval(() => {
      setHourlyTimer((prev) => (prev > 0 ? prev - 1 : 10800));
      setDailyTimer((prev) => (prev > 0 ? prev - 1 : 86400));
      setWeeklyTimer((prev) => (prev > 0 ? prev - 1 : 604800));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const showToast = (text, type = 'info') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  };

  const formatTimer = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // --- POWERBALL HANDLERS ---
  const toggleMainNumber = (num) => {
    if (selectedMains.includes(num)) {
      setSelectedMains(selectedMains.filter((n) => n !== num));
    } else {
      if (selectedMains.length < 5) {
        setSelectedMains([...selectedMains, num].sort((a, b) => a - b));
      } else {
        showToast('You can only pick 5 white balls!', 'warning');
      }
    }
  };

  const handleQuickPick = () => {
    const mains = [];
    while (mains.length < 5) {
      const r = Math.floor(Math.random() * 69) + 1;
      if (!mains.includes(r)) mains.push(r);
    }
    mains.sort((a, b) => a - b);
    const pb = Math.floor(Math.random() * 26) + 1;
    setSelectedMains(mains);
    setSelectedPowerball(pb);
    showToast('Quick Pick numbers selected!', 'success');
  };

  const buyPowerballTicket = (type, costGems) => {
    if (selectedMains.length !== 5 || !selectedPowerball) {
      showToast('Please pick 5 main numbers & 1 Powerball!', 'warning');
      return;
    }
    if (balance < costGems) {
      showToast('Not enough Gems in wallet!', 'error');
      return;
    }

    setBalance((prev) => prev - costGems);

    const newTicket = {
      id: 'PB-' + Math.floor(100000 + Math.random() * 900000),
      type: type.toUpperCase(),
      mains: [...selectedMains],
      powerball: selectedPowerball,
      cost: costGems,
      status: 'ACTIVE DRAW',
      winAmount: 0,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setTickets([newTicket, ...tickets]);
    setSelectedMains([]);
    setSelectedPowerball(null);
    setActivePowerballModal(null);
    showToast(`🎄 ${type} Powerball Ticket Purchased!`, 'success');
  };

  // --- RUB ONE OUT SCRATCHER HANDLERS ---
  const startScratcherGame = (tier) => {
    if (balance < tier.gems) {
      showToast(`Need ${tier.gems} Gems for ${tier.title}!`, 'error');
      return;
    }

    setBalance((prev) => prev - tier.gems);

    // Pick random prize based on win odds
    const win = tier.prizes[Math.floor(Math.random() * tier.prizes.length)];
    const pattern = RANDOM_CANVAS_PATTERNS[Math.floor(Math.random() * RANDOM_CANVAS_PATTERNS.length)];

    // Build 3x5 numbers matching Photo 5 style ticket
    const winningNums = [Math.floor(Math.random() * 50) + 1, Math.floor(Math.random() * 50) + 1];
    const playerGrid = Array.from({ length: 15 }, () => ({
      num: Math.floor(Math.random() * 50) + 1,
      prize: win > 0 ? win : Math.floor(Math.random() * 20) + 1
    }));

    // If won, guarantee one player number matches winning numbers
    if (win > 0) {
      playerGrid[Math.floor(Math.random() * 15)] = {
        num: winningNums[0],
        prize: win
      };
    }

    const cardData = {
      id: 'SCR-' + Math.floor(100000 + Math.random() * 900000),
      tier,
      winAmount: win,
      pattern,
      winningNums,
      playerGrid
    };

    setCurrentScratchCard(cardData);
    setActiveScratcher(tier);
    setCardRevealed(false);
    setScratchedPercent(0);

    setTimeout(() => {
      initScratchCanvas(tier, pattern);
    }, 150);
  };

  const initScratchCanvas = (tier, pattern) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Background metallic cover
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = tier.topColor;
    ctx.fillRect(0, 0, width, height);

    // Festive snow/gold dust overlay
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    for (let i = 0; i < 60; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 4 + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Print explicit Title on card surface
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 6;
    ctx.font = 'black 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(tier.title.toUpperCase(), width / 2, height / 2 - 15);

    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('RUB HERE TO REVEAL WINNERS', width / 2, height / 2 + 15);
    ctx.shadowBlur = 0;
  };

  const getCanvasPos = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  const scratchAt = (pos) => {
    const canvas = canvasRef.current;
    if (!canvas || cardRevealed) return;

    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 28, 0, Math.PI * 2);
    ctx.fill();

    // Check percent
    checkScratched();
  };

  const checkScratched = () => {
    const canvas = canvasRef.current;
    if (!canvas || cardRevealed) return;

    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparent = 0;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) transparent++;
    }

    const pct = Math.round((transparent / (pixels.length / 4)) * 100);
    setScratchedPercent(pct);

    if (pct > 55 && !cardRevealed) {
      revealScratchResult();
    }
  };

  const revealScratchResult = () => {
    setCardRevealed(true);
    setScratchedPercent(100);

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    if (currentScratchCard?.winAmount > 0) {
      setBalance((prev) => prev + currentScratchCard.winAmount);
      showToast(`🎁 YOU WON $${currentScratchCard.winAmount}! Merry Christmas!`, 'success');
    } else {
      showToast('Better luck on the next Rub!', 'info');
    }

    setScratchHistory((prev) => [
      {
        id: currentScratchCard.id,
        title: currentScratchCard.tier.title,
        cost: currentScratchCard.tier.gems,
        win: currentScratchCard.winAmount,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      ...prev
    ]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none pb-24 relative overflow-x-hidden">
      
      {/* --- CHRISTMAS SNOW PARTICLES OVERLAY --- */}
      <div className="fixed inset-0 pointer-events-none z-30 opacity-40">
        <div className="absolute top-2 left-10 text-white animate-bounce text-xs">❄</div>
        <div className="absolute top-12 right-8 text-white animate-pulse text-sm">❄</div>
        <div className="absolute top-1/3 left-4 text-white animate-pulse text-xs">❄</div>
        <div className="absolute top-2/3 right-12 text-white animate-bounce text-xs">❄</div>
      </div>

      {/* --- HEADER BAR (Profile & Gems Balance) --- */}
      <header className="sticky top-0 z-40 bg-emerald-950/90 backdrop-blur-md border-b border-emerald-800/60 px-4 py-3 flex items-center justify-between shadow-xl">
        <div className="flex items-center space-x-2.5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-red-600 via-amber-400 to-emerald-500 p-0.5 shadow-md">
            <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center font-black text-amber-300">
              {tgUser?.first_name ? tgUser.first_name.charAt(0).toUpperCase() : '🎅'}
            </div>
          </div>
          <div>
            <div className="text-sm font-black text-slate-100 leading-tight flex items-center gap-1">
              {tgUser?.first_name || 'Omar'}
              <span className="text-xs text-emerald-400">🎄</span>
            </div>
            <div className="text-[10px] text-amber-300 font-mono">@{tgUser?.username || 'Sei_Luv'}</div>
          </div>
        </div>

        {/* Balance Display with + Add Button */}
        <div className="flex items-center space-x-2">
          <div className="bg-slate-900/90 border border-emerald-600/40 rounded-full px-3 py-1 flex items-center space-x-1.5 shadow-inner">
            <Coins className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-xs font-black font-mono text-emerald-300">{balance.toLocaleString()}</span>
          </div>
          <button
            onClick={() => {
              setBalance((p) => p + 500);
              showToast('Added +500 Free Holiday Gems!', 'success');
            }}
            className="w-7 h-7 rounded-full bg-gradient-to-r from-red-600 to-emerald-600 flex items-center justify-center text-white shadow-md active:scale-90 transition-transform"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* --- TOAST NOTIFICATION --- */}
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-sm animate-bounce">
          <div className={`rounded-xl px-4 py-2.5 shadow-2xl flex items-center space-x-2 text-xs font-bold border ${
            toast.type === 'success' ? 'bg-emerald-900 border-emerald-400 text-emerald-100' :
            toast.type === 'error' ? 'bg-red-900 border-red-400 text-red-100' :
            'bg-slate-900 border-amber-400 text-amber-100'
          }`}>
            <Sparkles className="w-4 h-4 flex-shrink-0 text-amber-300" />
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      {/* --- TAB CONTENT AREA --- */}
      <main className="flex-1 max-w-md w-full mx-auto p-4 space-y-6">

        {/* ================= 1. HOME TAB (DEFAULT MAIN HUB) ================= */}
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* CHRISTMAS HERO BANNER */}
            <div className="relative rounded-3xl overflow-hidden border-2 border-red-600/40 bg-gradient-to-r from-red-950 via-slate-900 to-emerald-950 p-5 shadow-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-black tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-red-600/30 text-red-300 border border-red-500/40">
                    <Snowflake className="w-3 h-3 text-white" /> X-Mas Special
                  </span>
                  <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-100 to-amber-400 mt-1">
                    HOLIDAY JACKPOTS
                  </h1>
                  <p className="text-xs text-slate-300 mt-0.5">Win up to 10,000,000 Gems!</p>
                </div>
                <div className="text-3xl">🎁</div>
              </div>
            </div>

            {/* SECTION 1: POWERBALLS GAMES (3 APPS INSIDE POWERBALLS) */}
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-lg font-black text-slate-100 flex items-center gap-1.5">
                    <Trophy className="w-5 h-5 text-amber-400" /> PowerBalls Lotteries
                  </h2>
                  <p className="text-xs text-slate-400">Choose your draw schedule below</p>
                </div>
              </div>

              {/* 3 POWERBALL SUB-APPS */}
              <div className="grid grid-cols-1 gap-3">
                
                {/* A) 3-HOURLY POWERBALLS */}
                <div 
                  onClick={() => setActivePowerballModal('hourly')}
                  className="bg-slate-900/90 rounded-2xl p-3.5 border border-emerald-600/30 hover:border-emerald-500 flex items-center space-x-3 cursor-pointer shadow-lg active:scale-98 transition-all"
                >
                  <img src={ASSETS.POWERBALLS_COVER} alt="PowerBalls" className="w-20 h-20 rounded-xl object-cover border border-amber-400/40 shadow" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-emerald-400 uppercase tracking-wider">PowerBalls</span>
                      <span className="text-[10px] font-mono font-bold bg-emerald-950 px-2 py-0.5 rounded-full text-emerald-300 border border-emerald-800">
                        3-HOURLY
                      </span>
                    </div>
                    <div className="text-base font-black text-slate-100 mt-0.5">Jackpot: $500</div>
                    <div className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3 text-amber-400" /> Draw in: {formatTimer(hourlyTimer)}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-500" />
                </div>

                {/* B) DAILY POWERBALLS (5 PM EVERYDAY) */}
                <div 
                  onClick={() => setActivePowerballModal('daily')}
                  className="bg-slate-900/90 rounded-2xl p-3.5 border border-red-600/30 hover:border-red-500 flex items-center space-x-3 cursor-pointer shadow-lg active:scale-98 transition-all"
                >
                  <img src={ASSETS.POWERBALLS_COVER} alt="PowerBalls" className="w-20 h-20 rounded-xl object-cover border border-red-400/40 shadow" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-red-400 uppercase tracking-wider">PowerBalls</span>
                      <span className="text-[10px] font-mono font-bold bg-red-950 px-2 py-0.5 rounded-full text-red-300 border border-red-800">
                        DAILY 5 PM
                      </span>
                    </div>
                    <div className="text-base font-black text-slate-100 mt-0.5">Jackpot: $2,500</div>
                    <div className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3 text-amber-400" /> Next Draw: 5:00 PM
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-500" />
                </div>

                {/* C) WEEKLY POWERBALLS (5 PM EVERY FRIDAY) */}
                <div 
                  onClick={() => setActivePowerballModal('weekly')}
                  className="bg-slate-900/90 rounded-2xl p-3.5 border border-amber-500/30 hover:border-amber-400 flex items-center space-x-3 cursor-pointer shadow-lg active:scale-98 transition-all"
                >
                  <img src={ASSETS.POWERBALLS_COVER} alt="PowerBalls" className="w-20 h-20 rounded-xl object-cover border border-amber-400/40 shadow" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-400 uppercase tracking-wider">PowerBalls</span>
                      <span className="text-[10px] font-mono font-bold bg-amber-950 px-2 py-0.5 rounded-full text-amber-300 border border-amber-800">
                        WEEKLY (FRI 5 PM)
                      </span>
                    </div>
                    <div className="text-base font-black text-slate-100 mt-0.5">Jackpot: $10,000</div>
                    <div className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3 text-amber-400" /> Friday 5:00 PM
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-500" />
                </div>

              </div>
            </div>

            {/* SECTION 2: RUB ONE OUT SCRATCHERS */}
            <div className="space-y-3 pt-2">
              <div className="relative rounded-2xl overflow-hidden border border-red-600/40">
                <img src={ASSETS.RUB_ONE_OUT_BANNER} alt="Rub One Out" className="w-full h-32 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-4">
                  <div>
                    <h2 className="text-xl font-black text-amber-300 tracking-wide">RUB ONE OUT SCRATCHERS</h2>
                    <p className="text-xs text-slate-200">Instant Christmas Wins • Rub & Reveal</p>
                  </div>
                </div>
              </div>

              {/* 4 SCRATCHER CARDS TIERS */}
              <div className="grid grid-cols-2 gap-3">
                {SCRATCH_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    onClick={() => startScratcherGame(tier)}
                    className="bg-slate-900 rounded-2xl p-3 border border-slate-800 hover:border-amber-500/50 flex flex-col justify-between cursor-pointer active:scale-95 transition-all shadow-lg"
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-black text-amber-400">{tier.title}</span>
                        <span className="text-[10px] font-bold bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-800">
                          ${tier.price}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1">{tier.winOdds}</div>
                    </div>

                    <div className="mt-4 pt-2 border-t border-slate-800 flex justify-between items-center">
                      <span className="text-[10px] text-slate-400">Max Win</span>
                      <span className="text-xs font-black font-mono text-emerald-400">${tier.maxWin}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= 2. REWARDS TAB ================= */}
        {activeTab === 'rewards' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black text-slate-100 flex items-center justify-center gap-2">
                <Gift className="w-5 h-5 text-red-400" /> Holiday Rewards Hub
              </h2>
              <p className="text-xs text-slate-400">Claim your 7-Day Christmas Login Streak!</p>
            </div>

            {/* 7-DAY STREAK GRID */}
            <div className="grid grid-cols-4 gap-2">
              {['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'].map((day, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl border text-center flex flex-col items-center justify-center space-y-1 ${
                    streakDays[idx]
                      ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-md'
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  <span className="text-[10px] font-bold">{day}</span>
                  <Gift className={`w-5 h-5 ${streakDays[idx] ? 'text-amber-400' : 'text-slate-600'}`} />
                  <span className="text-[10px] font-mono font-bold">+{(idx + 1) * 100}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                showToast('Daily Christmas Bonus Claimed (+500 Gems)!', 'success');
                setBalance((p) => p + 500);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-emerald-600 font-black text-sm text-white shadow-lg active:scale-98 transition-all"
            >
              Claim Today's Reward (+500 Gems)
            </button>
          </div>
        )}

        {/* ================= 3. INVITE TAB ================= */}
        {activeTab === 'invite' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black text-slate-100 flex items-center justify-center gap-2">
                <Users className="w-5 h-5 text-amber-400" /> Invite Friends & Earn
              </h2>
              <p className="text-xs text-slate-400">Earn +1,000 Gems for every buddy invited!</p>
            </div>

            <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3">
              <div className="text-xs text-slate-300 font-bold">Your Referral Link</div>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  readOnly
                  value={`https://t.me/PowerBallsBot?start=ref_${tgUser?.id || '12345'}`}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-400"
                />
                <button
                  onClick={() => showToast('Referral link copied!', 'success')}
                  className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-xs font-bold text-white flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" /> Copy
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase">Invited Buddies (3)</h3>
              {['@Alex_Xmas', '@SantaHelper', '@CryptoElf'].map((friend, i) => (
                <div key={i} className="bg-slate-900 rounded-xl p-3 border border-slate-800 flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-200">{friend}</span>
                  <span className="text-emerald-400 font-mono font-bold">+1,000 Gems</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 4. HISTORY TAB ================= */}
        {activeTab === 'history' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black text-slate-100 flex items-center justify-center gap-2">
                <History className="w-5 h-5 text-blue-400" /> Activity History
              </h2>
              <p className="text-xs text-slate-400">Audit ledger of tickets & scratch wins</p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase">PowerBall Tickets</h3>
              {tickets.length === 0 ? (
                <div className="bg-slate-900 p-4 rounded-xl text-center text-xs text-slate-500">No tickets bought yet.</div>
              ) : (
                tickets.map((t) => (
                  <div key={t.id} className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                    <div>
                      <div className="text-xs font-bold text-amber-400">{t.type} Powerball</div>
                      <div className="text-[10px] text-slate-500">{t.timestamp}</div>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400">Active</span>
                  </div>
                ))
              )}

              <h3 className="text-xs font-bold text-slate-400 uppercase pt-2">Scratcher Results</h3>
              {scratchHistory.length === 0 ? (
                <div className="bg-slate-900 p-4 rounded-xl text-center text-xs text-slate-500">No scratch cards played yet.</div>
              ) : (
                scratchHistory.map((s, i) => (
                  <div key={i} className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex justify-between items-center">
                    <div>
                      <div className="text-xs font-bold text-slate-200">{s.title}</div>
                      <div className="text-[10px] text-slate-500">{s.timestamp}</div>
                    </div>
                    <span className={`text-xs font-mono font-bold ${s.win > 0 ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {s.win > 0 ? `+$${s.win}` : '$0'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ================= 5. EARN TAB ================= */}
        {activeTab === 'earn' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black text-slate-100 flex items-center justify-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" /> Holiday Quests & Quests
              </h2>
              <p className="text-xs text-slate-400">Complete tasks to earn free Gems!</p>
            </div>

            <div className="space-y-2">
              {[
                { id: 'tg', title: 'Join Official Telegram Channel', reward: 500 },
                { id: 'tw', title: 'Follow PowerBalls on Twitter', reward: 500 },
                { id: 'share', title: 'Share Game in Telegram Story', reward: 1000 }
              ].map((task) => {
                const isDone = completedTasks.includes(task.id);
                return (
                  <div key={task.id} className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 flex justify-between items-center">
                    <div>
                      <div className="text-xs font-bold text-slate-200">{task.title}</div>
                      <div className="text-[10px] font-mono text-emerald-400">+{task.reward} Gems</div>
                    </div>
                    <button
                      disabled={isDone}
                      onClick={() => {
                        setCompletedTasks([...completedTasks, task.id]);
                        setBalance((p) => p + task.reward);
                        showToast(`Task Complete (+${task.reward} Gems)!`, 'success');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        isDone ? 'bg-slate-800 text-slate-500' : 'bg-emerald-600 text-white hover:bg-emerald-500'
                      }`}
                    >
                      {isDone ? 'Claimed' : 'Complete'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </main>

      {/* ================= POWERBALL SELECTION MODAL ================= */}
      {activePowerballModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-end sm:items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-5 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-black text-amber-400 uppercase">
                  PowerBalls ({activePowerballModal})
                </h3>
                <p className="text-xs text-slate-400">Pick 5 Main + 1 Powerball</p>
              </div>
              <button onClick={() => setActivePowerballModal(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            {/* Numbers Display */}
            <div className="flex justify-center space-x-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                  {selectedMains[i] || '?'}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-rose-600 text-white font-bold text-xs flex items-center justify-center">
                {selectedPowerball || '?'}
              </div>
            </div>

            <button onClick={handleQuickPick} className="w-full py-2 bg-slate-800 text-amber-400 text-xs font-bold rounded-xl border border-slate-700">
              ⚡ Quick Pick
            </button>

            {/* Main Numbers Grid (1-69) */}
            <div className="grid grid-cols-7 gap-1 max-h-36 overflow-y-auto">
              {Array.from({ length: 69 }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => toggleMainNumber(n)}
                  className={`h-7 rounded text-xs font-bold ${selectedMains.includes(n) ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}`}
                >
                  {n}
                </button>
              ))}
            </div>

            {/* Buy Button */}
            <button
              onClick={() => buyPowerballTicket(activePowerballModal, 200)}
              className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-black text-sm rounded-xl shadow-lg"
            >
              Buy Ticket (200 Gems)
            </button>
          </div>
        </div>
      )}

      {/* ================= ACTIVE SCRATCHER GAME MODAL ================= */}
      {activeScratcher && currentScratchCard && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-5 space-y-4 text-center">
            
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-amber-400 uppercase">{activeScratcher.title}</span>
              <button onClick={() => setActiveScratcher(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            {/* Dynamic Photo 5 Style Underneath Card Surface */}
            <div className="relative w-full aspect-square max-w-[300px] mx-auto rounded-2xl overflow-hidden border-4 border-amber-500/40 shadow-2xl">
              
              {/* UNDERNEATH PHOTO 5 MATCHING NUMBERS GRID */}
              <div 
                className="absolute inset-0 p-3 flex flex-col justify-between"
                style={{ backgroundColor: currentScratchCard.pattern.bg }}
              >
                {/* Winning Numbers Header */}
                <div className="bg-black/40 p-2 rounded-xl text-center">
                  <div className="text-[10px] text-amber-300 font-bold uppercase">WINNING NUMBERS</div>
                  <div className="flex justify-center space-x-2 mt-1">
                    {currentScratchCard.winningNums.map((wn, i) => (
                      <span key={i} className="w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center">
                        {wn}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Player Grid */}
                <div className="grid grid-cols-5 gap-1">
                  {currentScratchCard.playerGrid.map((item, i) => (
                    <div key={i} className="bg-black/50 rounded p-1 text-center border border-white/10">
                      <div className="text-xs font-bold text-white">{item.num}</div>
                      <div className="text-[9px] font-mono text-emerald-400">${item.prize}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* OVERLAY HTML5 CANVAS SCRATCH SURFACE WITH PRINTED TITLE */}
              <canvas
                ref={canvasRef}
                width={300}
                height={300}
                onMouseDown={(e) => { isScratchingRef.current = true; scratchAt(getCanvasPos(e)); }}
                onMouseMove={(e) => { if (isScratchingRef.current) scratchAt(getCanvasPos(e)); }}
                onMouseUp={() => { isScratchingRef.current = false; }}
                onTouchStart={(e) => { isScratchingRef.current = true; scratchAt(getCanvasPos(e)); }}
                onTouchMove={(e) => { if (isScratchingRef.current) scratchAt(getCanvasPos(e)); }}
                onTouchEnd={() => { isScratchingRef.current = false; }}
                className={`absolute inset-0 w-full h-full cursor-pointer transition-opacity duration-300 ${
                  cardRevealed ? 'pointer-events-none opacity-0' : 'opacity-100'
                }`}
              />
            </div>

            {/* Controls */}
            <div className="flex space-x-2">
              <button onClick={revealScratchResult} className="flex-1 py-2.5 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl">
                Scratch All
              </button>
              <button onClick={() => setActiveScratcher(null)} className="py-2.5 px-4 bg-slate-800 text-slate-300 font-bold text-xs rounded-xl">
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ================= BOTTOM NAVIGATION BAR (MATCHES PHOTO 1 & 2 LAYOUT) ================= */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800/80 px-2 py-2">
        <div className="max-w-md mx-auto flex justify-around items-center">
          
          {/* 1. REWARDS */}
          <button
            onClick={() => setActiveTab('rewards')}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeTab === 'rewards' ? 'text-amber-400 font-bold' : 'text-slate-500'
            }`}
          >
            <Gift className="w-5 h-5" />
            <span className="text-[10px]">Rewards</span>
          </button>

          {/* 2. INVITE */}
          <button
            onClick={() => setActiveTab('invite')}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeTab === 'invite' ? 'text-amber-400 font-bold' : 'text-slate-500'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[10px]">Invite</span>
          </button>

          {/* 3. HOME (CENTER HIGHLIGHTED TAB - MATCHES PHOTO 1) */}
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center transition-all -mt-4 ${
              activeTab === 'home'
                ? 'w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 shadow-lg shadow-amber-400/30 ring-4 ring-slate-950 scale-110'
                : 'w-10 h-10 rounded-full bg-slate-800 text-slate-400'
            }`}
          >
            <Home className="w-6 h-6" />
          </button>

          {/* 4. HISTORY */}
          <button
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeTab === 'history' ? 'text-amber-400 font-bold' : 'text-slate-500'
            }`}
          >
            <History className="w-5 h-5" />
            <span className="text-[10px]">History</span>
          </button>

          {/* 5. EARN */}
          <button
            onClick={() => setActiveTab('earn')}
            className={`flex flex-col items-center space-y-1 transition-all ${
              activeTab === 'earn' ? 'text-amber-400 font-bold' : 'text-slate-500'
            }`}
          >
            <Zap className="w-5 h-5" />
            <span className="text-[10px]">Earn</span>
          </button>

        </div>
      </nav>

    </div>
  );
}

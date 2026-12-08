import React, { useState, useEffect, useRef } from 'react';
import {
  Home,
  Gift,
  Users,
  History,
  Zap,
  Trophy,
  Sparkles,
  Plus,
  Copy,
  Snowflake,
  Clock,
  Coins,
  ChevronRight
} from 'lucide-react';

const ASSETS = {
  POWERBALLS_COVER: '/IMG_1549.png',
  RUB_ONE_OUT_BANNER: '/IMG_1558.webp',
  SCRATCH_REF: '/IMG_1558.webp'
};

const SCRATCH_TIERS = [
  {
    id: 'just-the-tip',
    title: 'Just the Tip',
    price: 1,
    gems: 100,
    maxWin: 100,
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
    topColor: '#dc2626',
    winOdds: '1 in 1.8 Win Rate',
    prizes: [0, 10, 20, 50, 200, 1000, 5000, 10000]
  }
];

const RANDOM_CANVAS_PATTERNS = [
  { name: 'Candy Spiral', bg: '#7f1d1d', accent: '#fef08a' },
  { name: 'Golden Festive', bg: '#78350f', accent: '#fde047' },
  { name: 'Emerald Sparkle', bg: '#064e3b', accent: '#6ee7b7' },
  { name: 'Midnight Xmas', bg: '#1e1b4b', accent: '#93c5fd' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [tgUser, setTgUser] = useState(null);
  const [balance, setBalance] = useState(2500);
  const [toast, setToast] = useState(null);

  const [activePowerballModal, setActivePowerballModal] = useState(null);
  const [selectedMains, setSelectedMains] = useState([]);
  const [selectedPowerball, setSelectedPowerball] = useState(null);

  const [tickets, setTickets] = useState([]);
  const [scratchHistory, setScratchHistory] = useState([]);

  const [activeScratcher, setActiveScratcher] = useState(null);
  const [currentScratchCard, setCurrentScratchCard] = useState(null);
  const [scratchedPercent, setScratchedPercent] = useState(0);
  const [cardRevealed, setCardRevealed] = useState(false);
  const canvasRef = useRef(null);
  const isScratchingRef = useRef(false);

  const [streakDays] = useState([true, true, true, false, false, false, false]);
  const [completedTasks, setCompletedTasks] = useState([]);

  const [hourlyTimer, setHourlyTimer] = useState(7420);
  const [dailyTimer, setDailyTimer] = useState(28800);
  const [weeklyTimer, setWeeklyTimer] = useState(216000);

  useEffect(() => {
    if (window.Telegram && window.Telegram.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
      if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
        setTgUser(tg.initDataUnsafe.user);
      }
    }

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
    return (
      hrs.toString().padStart(2, '0') +
      ':' +
      mins.toString().padStart(2, '0') +
      ':' +
      secs.toString().padStart(2, '0')
    );
  };

  const toggleMainNumber = (num) => {
    if (selectedMains.includes(num)) {
      setSelectedMains(selectedMains.filter((n) => n !== num));
    } else if (selectedMains.length < 5) {
      setSelectedMains([...selectedMains, num].sort((a, b) => a - b));
    } else {
      showToast('You can only pick 5 white balls!', 'warning');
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
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setTickets([newTicket, ...tickets]);
    setSelectedMains([]);
    setSelectedPowerball(null);
    setActivePowerballModal(null);
    showToast(type + ' Powerball Ticket Purchased!', 'success');
  };

  const initScratchCanvas = (tier) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = tier.topColor;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    for (let i = 0; i < 60; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * width,
        Math.random() * height,
        Math.random() * 4 + 1,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 6;
    ctx.font = '900 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(tier.title.toUpperCase(), width / 2, height / 2 - 10);

    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('RUB HERE TO REVEAL WINNERS', width / 2, height / 2 + 15);
    ctx.shadowBlur = 0;
  };

  const startScratcherGame = (tier) => {
    if (balance < tier.gems) {
      showToast('Need ' + tier.gems + ' Gems for ' + tier.title + '!', 'error');
      return;
    }

    setBalance((prev) => prev - tier.gems);

    const win = tier.prizes[Math.floor(Math.random() * tier.prizes.length)];
    const pattern =
      RANDOM_CANVAS_PATTERNS[Math.floor(Math.random() * RANDOM_CANVAS_PATTERNS.length)];

    const winningNums = [
      Math.floor(Math.random() * 50) + 1,
      Math.floor(Math.random() * 50) + 1
    ];
    const playerGrid = Array.from({ length: 15 }, () => ({
      num: Math.floor(Math.random() * 50) + 1,
      prize: win > 0 ? win : Math.floor(Math.random() * 20) + 1
    }));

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
      initScratchCanvas(tier);
    }, 150);
  };

  const getCanvasPos = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  const revealScratchResult = () => {
    setCardRevealed(true);
    setScratchedPercent(100);

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    const wonAmount =
      currentScratchCard && currentScratchCard.winAmount ? currentScratchCard.winAmount : 0;
    if (wonAmount > 0) {
      setBalance((prev) => prev + wonAmount);
      showToast('YOU WON $' + wonAmount + '! Merry Christmas!', 'success');
    } else {
      showToast('Better luck on the next Rub!', 'info');
    }

    if (currentScratchCard) {
      setScratchHistory((prev) => [
        {
          id: currentScratchCard.id,
          title: currentScratchCard.tier.title,
          cost: currentScratchCard.tier.gems,
          win: wonAmount,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        ...prev
      ]);
    }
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

  const scratchAt = (pos) => {
    const canvas = canvasRef.current;
    if (!canvas || cardRevealed) return;

    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 28, 0, Math.PI * 2);
    ctx.fill();

    checkScratched();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans select-none pb-24 relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-30 opacity-40">
        <div className="absolute top-2 left-10 text-white animate-bounce text-xs">❄</div>
        <div className="absolute top-12 right-8 text-white animate-pulse text-sm">❄</div>
        <div className="absolute top-1/3 left-4 text-white animate-pulse text-xs">❄</div>
        <div className="absolute top-2/3 right-12 text-white animate-bounce text-xs">❄</div>
      </div>

      <header className="sticky top-0 z-40 bg-emerald-950/90 backdrop-blur-md border-b border-emerald-800/60 px-4 py-3 flex items-center justify-between shadow-xl">
        <div className="flex items-center space-x-2.5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-red-600 via-amber-400 to-emerald-500 p-0.5 shadow-md">
            <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center font-black text-amber-300">
              {tgUser && tgUser.first_name ? tgUser.first_name.charAt(0).toUpperCase() : '🎅'}
            </div>
          </div>
          <div>
            <div className="text-sm font-black text-slate-100 leading-tight flex items-center gap-1">
              {(tgUser && tgUser.first_name) || 'Omar'}
              <span className="text-xs text-emerald-400">🎄</span>
            </div>
            <div className="text-[10px] text-amber-300 font-mono">
              @{(tgUser && tgUser.username) || 'Sei_Luv'}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className="bg-slate-900/90 border border-emerald-600/40 rounded-full px-3 py-1 flex items-center space-x-1.5 shadow-inner">
            <Coins className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-xs font-black font-mono text-emerald-300">
              {balance.toLocaleString()}
            </span>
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

      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-sm animate-bounce">
          <div
            className={`rounded-xl px-4 py-2.5 shadow-2xl flex items-center space-x-2 text-xs font-bold border ${
              toast.type === 'success'
                ? 'bg-emerald-900 border-emerald-400 text-emerald-100'
                : toast.type === 'error'
                ? 'bg-red-900 border-red-400 text-red-100'
                : 'bg-slate-900 border-amber-400 text-amber-100'
            }`}
          >
            <Sparkles className="w-4 h-4 flex-shrink-0 text-amber-300" />
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-md w-full mx-auto p-4 space-y-6">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fadeIn">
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

            <div className="space-y-3">
              <div>
                <h2 className="text-lg font-black text-slate-100 flex items-center gap-1.5">
                  <Trophy className="w-5 h-5 text-amber-400" /> PowerBalls Lotteries
                </h2>
                <p className="text-xs text-slate-400">Choose your draw schedule below</p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div
                  onClick={() => setActivePowerballModal('hourly')}
                  className="bg-slate-900/90 rounded-2xl p-3.5 border border-emerald-600/30 hover:border-emerald-500 flex items-center space-x-3 cursor-pointer shadow-lg transition-all"
                >
                  <img
                    src={ASSETS.POWERBALLS_COVER}
                    alt="PowerBalls"
                    className="w-20 h-20 rounded-xl object-cover border border-amber-400/40 shadow"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-emerald-400 uppercase tracking-wider">
                        PowerBalls
                      </span>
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

                <div
                  onClick={() => setActivePowerballModal('daily')}
                  className="bg-slate-900/90 rounded-2xl p-3.5 border border-red-600/30 hover:border-red-500 flex items-center space-x-3 cursor-pointer shadow-lg transition-all"
                >
                  <img
                    src={ASSETS.POWERBALLS_COVER}
                    alt="PowerBalls"
                    className="w-20 h-20 rounded-xl object-cover border border-red-400/40 shadow"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-red-400 uppercase tracking-wider">
                        PowerBalls
                      </span>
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

                <div
                  onClick={() => setActivePowerballModal('weekly')}
                  className="bg-slate-900/90 rounded-2xl p-3.5 border border-amber-500/30 hover:border-amber-400 flex items-center space-x-3 cursor-pointer shadow-lg transition-all"
                >
                  <img
                    src={ASSETS.POWERBALLS_COVER}
                    alt="PowerBalls"
                    className="w-20 h-20 rounded-xl object-cover border border-amber-400/40 shadow"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-400 uppercase tracking-wider">
                        PowerBalls
                      </span>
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

            <div className="space-y-3 pt-2">
              <div className="relative rounded-2xl overflow-hidden border border-red-600/40">
                <img
                  src={ASSETS.RUB_ONE_OUT_BANNER}
                  alt="Rub One Out"
                  className="w-full h-32 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-4">
                  <div>
                    <h2 className="text-xl font-black text-amber-300 tracking-wide">
                      RUB ONE OUT SCRATCHERS
                    </h2>
                    <p className="text-xs text-slate-200">Instant Christmas Wins • Rub &amp; Reveal</p>
                  </div>
                </div>
              </div>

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

        {activeTab === 'rewards' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black text-slate-100 flex items-center justify-center gap-2">
                <Gift className="w-5 h-5 text-red-400" /> Holiday Rewards Hub
              </h2>
              <p className="text-xs text-slate-400">Claim your 7-Day Christmas Login Streak!</p>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'].map((day, idx) => (
                <div
                  key={day}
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
              className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-emerald-600 font-black text-sm text-white shadow-lg transition-all"
            >
              Claim Today&apos;s Reward (+500 Gems)
            </button>
          </div>
        )}

        {activeTab === 'invite' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black text-slate-100 flex items-center justify-center gap-2">
                <Users className="w-5 h-5 text-amber-400" /> Invite Friends &amp; Earn
              </h2>
              <p className="text-xs text-slate-400">Earn +1,000 Gems for every buddy invited!</p>
            </div>

            <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3">
              <div className="text-xs text-slate-300 font-bold">Your Referral Link</div>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  readOnly
                  value={'https://t.me/PowerBallsBot?start=ref_' + ((tgUser && tgUser.id) || '12345')}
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
              {['@Alex_Xmas', '@SantaHelper', '@CryptoElf'].map((friend) => (
                <div
                  key={friend}
                  className="bg-slate-900 rounded-xl p-3 border border-slate-800 flex justify-between items-center text-xs"
                >
                  <span className="font-bold text-slate-200">{friend}</span>
                  <span className="text-emerald-400 font-mono font-bold">+1,000 Gems</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black text-slate-100 flex items-center justify-center gap-2">
                <History className="w-5 h-5 text-blue-400" /> Activity History
              </h2>
              <p className="text-xs text-slate-400">Audit ledger of tickets &amp; scratch wins</p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase">PowerBall Tickets</h3>
              {tickets.length === 0 ? (
                <div className="bg-slate-900 p-4 rounded-xl text-center text-xs text-slate-500">
                  No tickets bought yet.
                </div>
              ) : (
                tickets.map((t) => (
                  <div
                    key={t.id}
                    className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex justify-between items-center"
                  >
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
                <div className="bg-slate-900 p-4 rounded-xl text-center text-xs text-slate-500">
                  No scratch cards played yet.
                </div>
              ) : (
                scratchHistory.map((s) => (
                  <div
                    key={s.id}
                    className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex justify-between items-center"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-200">{s.title}</div>
                      <div className="text-[10px] text-slate-500">{s.timestamp}</div>
                    </div>
                    <span
                      className={`text-xs font-mono font-bold ${
                        s.win > 0 ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                    >
                      {s.win > 0 ? '+$' + s.win : '$0'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'earn' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="text-center space-y-1">
              <h2 className="text-xl font-black text-slate-100 flex items-center justify-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" /> Holiday Quests &amp; Tasks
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
                  <div
                    key={task.id}
                    className="bg-slate-900 p-3.5 rounded-2xl border border-slate-800 flex justify-between items-center"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-200">{task.title}</div>
                      <div className="text-[10px] font-mono text-emerald-400">+{task.reward} Gems</div>
                    </div>
                    <button
                      disabled={isDone}
                      onClick={() => {
                        setCompletedTasks([...completedTasks, task.id]);
                        setBalance((p) => p + task.reward);
                        showToast('Task Complete (+' + task.reward + ' Gems)!', 'success');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                        isDone
                          ? 'bg-slate-800 text-slate-500'
                          : 'bg-emerald-600 text-white hover:bg-emerald-500'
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

      {activePowerballModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-end justify-center p-0">
          <div className="bg-slate-900 border-t border-amber-500/40 rounded-t-3xl w-full max-w-md p-5 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-lg font-black text-amber-300 uppercase">
                  {activePowerballModal} PowerBall
                </h3>
                <p className="text-xs text-slate-400">Select 5 main numbers &amp; 1 Powerball</p>
              </div>
              <button
                onClick={() => setActivePowerballModal(null)}
                className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-xl border border-slate-800">
              <button
                onClick={handleQuickPick}
                className="px-3 py-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-lg text-xs font-bold flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" /> Quick Pick
              </button>
              <div className="text-xs font-mono">
                Selected: <span className="text-emerald-400 font-bold">{selectedMains.length}/5</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-400">Main White Balls</span>
              <div className="grid grid-cols-7 gap-1.5 max-h-40 overflow-y-auto p-1 bg-slate-950 rounded-xl border border-slate-800">
                {Array.from({ length: 69 }, (_, i) => i + 1).map((num) => {
                  const isSel = selectedMains.includes(num);
                  return (
                    <button
                      key={num}
                      onClick={() => toggleMainNumber(num)}
                      className={`h-8 rounded-lg text-xs font-bold transition-all ${
                        isSel
                          ? 'bg-amber-400 text-slate-950 shadow-md font-black scale-105'
                          : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-red-400">Powerball</span>
              <div className="grid grid-cols-7 gap-1.5 max-h-28 overflow-y-auto p-1 bg-slate-950 rounded-xl border border-slate-800">
                {Array.from({ length: 26 }, (_, i) => i + 1).map((num) => {
                  const isSel = selectedPowerball === num;
                  return (
                    <button
                      key={num}
                      onClick={() => setSelectedPowerball(num)}
                      className={`h-8 rounded-lg text-xs font-bold transition-all ${
                        isSel
                          ? 'bg-red-600 text-white shadow-md font-black scale-105'
                          : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => buyPowerballTicket(activePowerballModal, 200)}
              className="w-full py-3 bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 rounded-xl text-sm font-black text-white shadow-lg transition-all"
            >
              Buy Ticket (200 Gems)
            </button>
          </div>
        </div>
      )}

      {activeScratcher && currentScratchCard && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/40 rounded-3xl w-full max-w-sm p-4 space-y-4 text-center shadow-2xl relative">
            <button
              onClick={() => {
                setActiveScratcher(null);
                setCurrentScratchCard(null);
              }}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-bold"
            >
              ✕
            </button>

            <div>
              <span className="text-xs font-black text-amber-400 uppercase tracking-widest">
                Rub One Out
              </span>
              <h3 className="text-xl font-black text-slate-100">{currentScratchCard.tier.title}</h3>
              <p className="text-[10px] text-slate-400">Rub canvas below to reveal your prize!</p>
            </div>

            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-inner bg-slate-950">
              <div className="absolute inset-0 p-3 flex flex-col justify-between bg-gradient-to-b from-slate-900 to-slate-950">
                <div className="text-center">
                  <div className="text-[10px] font-bold text-amber-400 uppercase">Winning Numbers</div>
                  <div className="flex justify-center gap-2 mt-1">
                    {currentScratchCard.winningNums.map((n, idx) => (
                      <span
                        key={idx}
                        className="w-7 h-7 rounded-full bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center shadow"
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-1.5 my-1">
                  {currentScratchCard.playerGrid.map((cell, idx) => {
                    const isWin = currentScratchCard.winningNums.includes(cell.num);
                    return (
                      <div
                        key={idx}
                        className={`p-1 rounded-lg border text-center flex flex-col items-center justify-center ${
                          isWin
                            ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                            : 'bg-slate-900 border-slate-800 text-slate-300'
                        }`}
                      >
                        <span className="text-[10px] font-black">{cell.num}</span>
                        <span className="text-[8px] font-mono font-bold text-amber-400">
                          ${cell.prize}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <canvas
                ref={canvasRef}
                width={320}
                height={240}
                onMouseDown={() => {
                  isScratchingRef.current = true;
                }}
                onMouseUp={() => {
                  isScratchingRef.current = false;
                }}
                onMouseMove={(e) => {
                  if (isScratchingRef.current) scratchAt(getCanvasPos(e));
                }}
                onTouchStart={() => {
                  isScratchingRef.current = true;
                }}
                onTouchEnd={() => {
                  isScratchingRef.current = false;
                }}
                onTouchMove={(e) => {
                  if (isScratchingRef.current) scratchAt(getCanvasPos(e));
                }}
                className="absolute inset-0 w-full h-full cursor-pointer touch-none z-10"
              />
            </div>

            <div className="flex justify-between items-center text-xs px-2">
              <span className="text-slate-400">
                Progress:{' '}
                <strong className="text-amber-400 font-mono">{scratchedPercent}%</strong>
              </span>
              {cardRevealed ? (
                <span className="font-bold text-emerald-400">Card Revealed!</span>
              ) : (
                <button
                  onClick={revealScratchResult}
                  className="text-xs text-amber-400 underline font-bold"
                >
                  Auto Reveal
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 max-w-md mx-auto">
        <div className="grid grid-cols-5 h-16">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
              activeTab === 'home' ? 'text-amber-400 font-bold' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px]">Home</span>
          </button>

          <button
            onClick={() => setActiveTab('rewards')}
            className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
              activeTab === 'rewards'
                ? 'text-amber-400 font-bold'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Gift className="w-5 h-5" />
            <span className="text-[10px]">Rewards</span>
          </button>

          <button
            onClick={() => setActiveTab('invite')}
            className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
              activeTab === 'invite'
                ? 'text-amber-400 font-bold'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[10px]">Invite</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
              activeTab === 'history'
                ? 'text-amber-400 font-bold'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <History className="w-5 h-5" />
            <span className="text-[10px]">History</span>
          </button>

          <button
            onClick={() => setActiveTab('earn')}
            className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
              activeTab === 'earn' ? 'text-amber-400 font-bold' : 'text-slate-500 hover:text-slate-300'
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

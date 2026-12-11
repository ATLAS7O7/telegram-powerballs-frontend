import React, { useState, useEffect } from 'react';

export default function App() {
  const [tgUser, setTgUser] = useState(null);
  const [balance, setBalance] = useState(0);
  const [statusMsg, setStatusMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      if (tg.initDataUnsafe?.user) {
        setTgUser(tg.initDataUnsafe.user);
      }
    }
  }, []);

  const buyGems = async (stars = 50, gems = 500) => {
    if (loading) return;
    setLoading(true);
    setStatusMsg('');

    try {
      const res = await fetch('/api/create-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stars, gems })
      });
      const data = await res.json();

      if (!res.ok || !data.invoiceLink) {
        setStatusMsg(data.error || `Invoice failed (${res.status})`);
        setLoading(false);
        return;
      }

      const openInvoice = window.Telegram?.WebApp?.openInvoice;
      if (typeof openInvoice === 'function') {
        openInvoice(data.invoiceLink, (status) => {
          if (status === 'paid') {
            setBalance((prev) => prev + gems);
            setStatusMsg(`Paid! +${gems} Gems added.`);
          } else {
            setStatusMsg(`Payment status: ${status}`);
          }
          setLoading(false);
        });
      } else {
        setStatusMsg('Invoice created. Open inside Telegram to pay with Stars.');
        setLoading(false);
      }
    } catch (err) {
      setStatusMsg(err?.message || 'Network error calling /api/create-invoice');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-5 flex flex-col justify-between max-w-md mx-auto">
      <div className="space-y-6">
        <div className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <div>
            <div className="text-sm font-bold">
              {tgUser?.first_name || 'Player'}
            </div>
            <div className="text-xs text-slate-400">
              Gems: <span className="text-emerald-400 font-mono font-bold">{balance}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => buyGems(50, 500)}
            disabled={loading}
            className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold text-lg flex items-center justify-center disabled:opacity-50"
          >
            +
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
          <h1 className="text-lg font-bold text-amber-300">PowerBalls &amp; Rub One Out</h1>
          <p className="text-xs text-slate-400">
            Start with 0 Gems. Tap + or choose a pack below to pay with Telegram Stars.
          </p>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => buyGems(10, 100)}
              disabled={loading}
              className="p-3 rounded-xl bg-slate-800 text-left disabled:opacity-50"
            >
              <div className="text-xs font-bold text-emerald-300">100 Gems</div>
              <div className="text-[11px] text-amber-400">10 Stars</div>
            </button>

            <button
              type="button"
              onClick={() => buyGems(50, 500)}
              disabled={loading}
              className="p-3 rounded-xl bg-slate-800 text-left disabled:opacity-50"
            >
              <div className="text-xs font-bold text-emerald-300">500 Gems</div>
              <div className="text-[11px] text-amber-400">50 Stars</div>
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="bg-slate-900 border border-amber-400/50 rounded-xl p-3 text-xs text-amber-200">
            {statusMsg}
          </div>
        )}
      </div>

      <div className="text-[11px] text-slate-500 text-center pt-6">
        Telegram Stars (XTR) Checkout
      </div>
    </div>
  );
}

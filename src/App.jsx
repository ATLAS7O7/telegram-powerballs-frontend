import { useEffect, useState } from 'react';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (window.Telegram && window.Telegram.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      setUser(tg.initDataUnsafe ? tg.initDataUnsafe.user : null);
    }
  }, []);

  return (
    <div style={{ padding: '24px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>Lottery Mini App</h1>
      {user ? (
        <p>Welcome, {user.first_name}!</p>
      ) : (
        <p>Open this inside Telegram to see your name.</p>
      )}
      <button style={{ padding: '12px 24px', fontSize: '16px' }}>
        Pick Numbers
      </button>
    </div>
  );
}

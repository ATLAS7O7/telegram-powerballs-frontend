export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const botToken = process.env.BOT_TOKEN;
  if (!botToken) {
    return res.status(500).json({ error: 'Missing BOT_TOKEN on Vercel' });
  }

  const { stars = 50, gems = 500 } = req.body || {};

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/createInvoiceLink`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: `${gems} Holiday Gems`,
          description: `Top up ${gems} Gems in PowerBalls`,
          payload: JSON.stringify({ gems, ts: Date.now() }),
          provider_token: '',
          currency: 'XTR',
          prices: [{ label: `${gems} Gems`, amount: Number(stars) }]
        })
      }
    );

    const data = await response.json();
    if (!data.ok) {
      return res.status(400).json({ error: data.description });
    }

    return res.status(200).json({ invoiceLink: data.result });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const botToken = process.env.BOT_TOKEN;
  if (!botToken) {
    return res.status(500).json({ error: 'BOT_TOKEN is not configured' });
  }

  try {
    const { stars = 50, gems = 500 } = req.body || {};
    const starAmount = Math.max(1, Number(stars) || 50);
    const gemAmount = Math.max(1, Number(gems) || 500);

    const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/createInvoiceLink`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `${gemAmount} PowerBalls Gems`,
        description: `Purchase ${gemAmount} Gems for PowerBalls & Rub One Out`,
        payload: JSON.stringify({ gems: gemAmount, stars: starAmount }),
        currency: 'XTR',
        prices: [{ label: `${gemAmount} Gems`, amount: starAmount }]
      })
    });

    const data = await tgRes.json();
    if (!tgRes.ok || !data.ok || !data.result) {
      return res.status(500).json({ error: data.description || 'Failed to create invoice link' });
    }

    return res.status(200).json({ invoiceLink: data.result });
  } catch {
    return res.status(500).json({ error: 'Server error creating invoice' });
  }
}

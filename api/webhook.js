export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(200).send('Webhook is active');
  }

  const botToken = process.env.BOT_TOKEN;
  if (!botToken) {
    return res.status(500).json({ error: 'Missing BOT_TOKEN' });
  }

  const update = req.body || {};

  try {
    if (update.pre_checkout_query) {
      const tgRes = await fetch(
        `https://api.telegram.org/bot${botToken}/answerPreCheckoutQuery`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            pre_checkout_query_id: update.pre_checkout_query.id,
            ok: true
          })
        }
      );
      const tgData = await tgRes.json().catch(() => ({}));
      if (!tgRes.ok || tgData.ok === false) {
        return res.status(200).json({
          ok: false,
          error: tgData.description || 'Failed to answer pre-checkout query'
        });
      }
    }

    if (update.message?.successful_payment) {
      return res.status(200).json({
        ok: true,
        payment: update.message.successful_payment
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(200).json({ ok: false, error: err?.message || 'Webhook error' });
  }
}

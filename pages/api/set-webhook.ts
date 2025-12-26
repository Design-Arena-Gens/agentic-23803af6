import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const WEBHOOK_URL = process.env.WEBHOOK_URL || 'https://agentic-23803af6.vercel.app/api/webhook';

  if (!BOT_TOKEN) {
    return res.status(500).json({ error: 'Bot token not configured' });
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/setWebhook`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: WEBHOOK_URL,
          allowed_updates: ['message'],
        }),
      }
    );

    const data = await response.json();

    if (data.ok) {
      res.status(200).json({
        success: true,
        message: 'Webhook set successfully',
        webhook_url: WEBHOOK_URL
      });
    } else {
      res.status(500).json({
        success: false,
        error: data.description
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to set webhook'
    });
  }
}

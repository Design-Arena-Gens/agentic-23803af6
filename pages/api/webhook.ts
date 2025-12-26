import { Bot, webhookCallback } from 'grammy';
import OpenAI from 'openai';
import type { NextApiRequest, NextApiResponse } from 'next';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';

const bot = new Bot(BOT_TOKEN);
const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

// Handle start command
bot.command('start', (ctx) => {
  ctx.reply(
    '👋 سلام! به ربات مترجم نوت‌بوک خوش آمدید.\n\n' +
    'فایل .ipynb خود را ارسال کنید تا محتوای آن را استخراج و به فارسی ترجمه کنم.\n\n' +
    '📝 نکته: فایل باید فرمت Jupyter Notebook داشته باشد.'
  );
});

// Handle document uploads
bot.on('message:document', async (ctx) => {
  const document = ctx.message.document;

  if (!document.file_name?.endsWith('.ipynb')) {
    return ctx.reply('❌ لطفا یک فایل .ipynb ارسال کنید.');
  }

  await ctx.reply('⏳ در حال پردازش فایل...');

  try {
    // Download file
    const file = await ctx.api.getFile(document.file_id);
    const fileUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${file.file_path}`;

    const response = await fetch(fileUrl);
    const notebookContent = await response.text();
    const notebook = JSON.parse(notebookContent);

    // Extract content from notebook
    let extractedText = '';

    if (notebook.cells && Array.isArray(notebook.cells)) {
      for (const cell of notebook.cells) {
        if (cell.cell_type === 'markdown' && cell.source) {
          const source = Array.isArray(cell.source) ? cell.source.join('') : cell.source;
          extractedText += source + '\n\n';
        } else if (cell.cell_type === 'code' && cell.source) {
          const source = Array.isArray(cell.source) ? cell.source.join('') : cell.source;
          extractedText += '```\n' + source + '\n```\n\n';
        }
      }
    }

    if (!extractedText.trim()) {
      return ctx.reply('❌ محتوایی برای ترجمه یافت نشد.');
    }

    await ctx.reply('🤖 در حال ترجمه با ChatGPT...');

    // Translate with ChatGPT
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'شما یک مترجم حرفه‌ای هستید. محتوای نوت‌بوک LLM را به فارسی روان و طبیعی ترجمه کنید. از اصطلاحات فنی مناسب استفاده کنید و ساختار اصلی را حفظ نمایید.'
        },
        {
          role: 'user',
          content: `لطفا این محتوای نوت‌بوک را به فارسی ترجمه کنید:\n\n${extractedText}`
        }
      ],
      temperature: 0.3,
      max_tokens: 4000
    });

    const translatedText = completion.choices[0]?.message?.content || 'خطا در ترجمه';

    // Split message if too long (Telegram has 4096 character limit)
    const chunkSize = 4000;
    if (translatedText.length <= chunkSize) {
      await ctx.reply('✅ ترجمه:\n\n' + translatedText);
    } else {
      await ctx.reply('✅ ترجمه (بخش ۱):');
      for (let i = 0; i < translatedText.length; i += chunkSize) {
        const chunk = translatedText.slice(i, i + chunkSize);
        await ctx.reply(chunk);
      }
    }

  } catch (error) {
    console.error('Error processing notebook:', error);
    await ctx.reply(
      '❌ خطا در پردازش فایل.\n\n' +
      'لطفا مطمئن شوید:\n' +
      '• فایل یک نوت‌بوک معتبر است\n' +
      '• اندازه فایل مناسب است\n' +
      '• فرمت JSON صحیح است'
    );
  }
});

// Handle other messages
bot.on('message', (ctx) => {
  ctx.reply('لطفا یک فایل .ipynb ارسال کنید یا /start را بزنید.');
});

export default webhookCallback(bot, 'next-js');

export const config = {
  api: {
    bodyParser: false,
  },
};

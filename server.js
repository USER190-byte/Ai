import 'dotenv/config';
import express from 'express';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const MODEL_ID = 'openai/gpt-oss-120b';

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use('/api/', rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Çok fazla istek gönderdin. Bir dakika sonra tekrar dene.' }
}));

app.get('/api/status', (_req, res) => {
  res.json({ ready: Boolean(GROQ_API_KEY), model: '8/E 1.0' });
});

app.post('/api/chat', async (req, res) => {
  if (!GROQ_API_KEY) {
    return res.status(503).json({ error: 'Sunucu API anahtarı ayarlanmamış. Site yöneticisi GROQ_API_KEY eklemeli.' });
  }

  const messages = req.body?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 60) {
    return res.status(400).json({ error: 'Geçersiz sohbet mesajları.' });
  }

  // GPT-OSS 120B on Groq is text-only. Do not forward image payloads.
  for (const message of messages) {
    if (!message || !['user', 'assistant'].includes(message.role) ||
        typeof message.content !== 'string') {
      return res.status(400).json({
        error: '8/E 1.0 şu anda yalnızca metin kabul ediyor; görsel analiz bu modelde desteklenmiyor.'
      });
    }
    if (message.content.length > 30000) {
      return res.status(413).json({ error: 'Mesaj çok uzun. Lütfen kısaltıp tekrar gönder.' });
    }
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: MODEL_ID,
        messages: [
          { role: 'system', content: 'Sen 8/E Studios tarafından geliştirilen 8/E AI asistanısın. Kullanıcıyla Türkçe konuş. Yardımsever, anlaşılır ve net ol. Kod istendiğinde kod blokları içinde eksiksiz örnekler ver.' },
          ...messages
        ],
        max_tokens: 4096,
        temperature: 0.7
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const detail = data?.error?.message || `Groq API HTTP ${response.status}`;
      return res.status(response.status >= 500 ? 502 : response.status).json({ error: detail });
    }
    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== 'string') {
      return res.status(502).json({ error: 'Groq geçerli bir yanıt döndürmedi.' });
    }
    return res.json({ reply, model: '8/E 1.0' });
  } catch (error) {
    console.error('Groq request failed:', error.message);
    return res.status(502).json({ error: 'Groq servisine ulaşılamadı. Daha sonra tekrar dene.' });
  }
});

app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`8/E AI server running on port ${PORT}`));

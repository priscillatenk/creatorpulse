import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());
app.use(express.static(__dirname));

function validateHandle(handle) {
  return /^[a-zA-Z0-9._]{1,64}$/.test(handle);
}

app.get('/api/profile', async (req, res) => {
  const handle = req.query.handle?.trim();
  if (!handle || !validateHandle(handle)) {
    return res.status(400).json({ message: 'Invalid TikTok handle.' });
  }
  try {
    const r = await fetch(`https://api.scrapecreators.com/v1/tiktok/profile?handle=${handle}`, {
      headers: { 'x-api-key': process.env.SCRAPECREATORS_API_KEY }
    });
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

app.get('/api/videos', async (req, res) => {
  const handle = req.query.handle?.trim();
  if (!handle || !validateHandle(handle)) {
    return res.status(400).json({ message: 'Invalid TikTok handle.' });
  }
  try {
    const r = await fetch(`https://api.scrapecreators.com/v3/tiktok/profile/videos?handle=${handle}`, {
      headers: { 'x-api-key': process.env.SCRAPECREATORS_API_KEY }
    });
    const data = await r.json();

    // Normalize v3 aweme_list format to flat fields the client expects
    if (data.aweme_list) {
      data.data = data.aweme_list.map(v => ({
        ...v,
        play_count:    v.statistics?.play_count    ?? 0,
        like_count:    v.statistics?.digg_count    ?? 0,
        comment_count: v.statistics?.comment_count ?? 0,
        share_count:   v.statistics?.share_count   ?? 0,
        title:         v.desc,
      }));
    }

    res.status(r.status).json(data);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

app.post('/api/analyze', async (req, res) => {
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(req.body)
    });
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'tiktok_analytics.html'));
});

app.listen(PORT, () => {
  console.log(`CreatorPulse running at http://localhost:${PORT}`);
  console.log(`ScrapeCreators key: ${process.env.SCRAPECREATORS_API_KEY ? '✓ loaded' : '✗ MISSING'}`);
  console.log(`Anthropic key:      ${process.env.ANTHROPIC_API_KEY ? '✓ loaded' : '✗ MISSING'}`);
});

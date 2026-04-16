import express from 'express';
import fetch from 'node-fetch';

const router = express.Router();

const FALLBACK_APOD = {
  title: 'The Milky Way Galaxy',
  date: new Date().toISOString().split('T')[0],
  explanation: 'Our home galaxy, the Milky Way, is a barred spiral galaxy containing over 200 billion stars. When viewed from Earth on a dark, clear night, it appears as a hazy band of light arching across the sky. This image showcases the galaxy\'s majestic spiral arms, the dense galactic core, and the dark dust lanes that weave through the stellar tapestry. The Milky Way spans approximately 100,000 light-years in diameter.',
  url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/ESO-VLT-Laser-phot-0a-99.jpg/800px-ESO-VLT-Laser-phot-0a-99.jpg',
  hdurl: 'https://upload.wikimedia.org/wikipedia/commons/4/43/ESO-VLT-Laser-phot-0a-99.jpg',
  media_type: 'image',
  copyright: 'ESO/Y. Beletsky (Wikimedia Commons)',
};

router.get('/apod', async (req, res) => {
  try {
    const params = new URLSearchParams({ api_key: 'DEMO_KEY' });
    if (req.query.date) params.set('date', req.query.date);
    if (req.query.start_date) params.set('start_date', req.query.start_date);
    if (req.query.end_date) params.set('end_date', req.query.end_date);

    const response = await fetch(`https://api.nasa.gov/planetary/apod?${params}`, {
      timeout: 8000,
    });

    if (!response.ok) throw new Error(`NASA API returned ${response.status}`);

    const data = await response.json();
    res.json({ success: true, data, source: 'nasa' });
  } catch (err) {
    console.warn('NASA APOD API failed, using fallback:', err.message);
    res.json({ success: true, data: FALLBACK_APOD, source: 'fallback' });
  }
});

export default router;

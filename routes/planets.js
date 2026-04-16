import express from 'express';
import { getPlanetData } from '../utils/astro-calc.js';

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const data = getPlanetData();
    res.json({ success: true, data, count: data.length });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/:name', (req, res) => {
  try {
    const planets = getPlanetData();
    const planet = planets.find(p => p.name.toLowerCase() === req.params.name.toLowerCase());
    if (!planet) return res.status(404).json({ success: false, error: 'Planet not found' });
    res.json({ success: true, data: planet });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;

import express from 'express';
import { getWeatherData } from '../utils/astro-calc.js';

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const data = getWeatherData();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;

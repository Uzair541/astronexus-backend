import express from 'express';
import { getMoonData } from '../utils/astro-calc.js';

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const date = req.query.date ? new Date(req.query.date) : new Date();
    if (isNaN(date.getTime())) {
      return res.status(400).json({ error: 'Invalid date parameter' });
    }
    const data = getMoonData(date);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;

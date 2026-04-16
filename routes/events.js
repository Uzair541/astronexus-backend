import express from 'express';
import { getSpaceEvents } from '../utils/astro-calc.js';

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const all = getSpaceEvents();
    const now = new Date();
    let events = all;

    if (req.query.type) {
      events = events.filter(e => e.type === req.query.type);
    }

    if (req.query.upcoming !== 'false') {
      events = events.filter(e => new Date(e.date) >= now);
    }

    const limit = parseInt(req.query.limit) || 50;
    events = events.slice(0, limit);

    res.json({ success: true, data: events, count: events.length });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;

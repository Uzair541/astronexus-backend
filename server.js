import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

// Routes
import moonRouter from './routes/moon.js';
import weatherRouter from './routes/weather.js';
import planetsRouter from './routes/planets.js';
import eventsRouter from './routes/events.js';
import nasaRouter from './routes/nasa.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:4173', 'http://localhost:3000'],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} → ${res.statusCode} [${duration}ms]`);
  });
  next();
});

// ── Health check ──────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'AstroNexus API',
    version: '1.0.0',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// ── API Routes ────────────────────────────────────────────────
app.use('/api/moon', moonRouter);
app.use('/api/weather', weatherRouter);
app.use('/api/planets', planetsRouter);
app.use('/api/events', eventsRouter);
app.use('/api/nasa', nasaRouter);

// API info
app.get('/api', (req, res) => {
  res.json({
    name: 'AstroNexus API',
    version: '1.0.0',
    endpoints: [
      'GET /api/moon',
      'GET /api/moon?date=YYYY-MM-DD',
      'GET /api/weather',
      'GET /api/planets',
      'GET /api/planets/:name',
      'GET /api/events',
      'GET /api/events?type=meteor_shower',
      'GET /api/nasa/apod',
      'GET /api/nasa/apod?date=YYYY-MM-DD',
    ],
  });
});

// ── Serve frontend (if built) ─────────────────────────────────
const distPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(distPath));
app.get('*', (req, res) => {
  const indexPath = path.join(distPath, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.status(404).json({ error: 'Frontend not built. Run: cd frontend && npm run build' });
    }
  });
});

// ── Error handler ─────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

// ── Start server ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════╗
║       🌌 AstroNexus API Server       ║
╠══════════════════════════════════════╣
║  Running on: http://localhost:${PORT}  ║
║  API Docs:   http://localhost:${PORT}/api ║
║  Health:     http://localhost:${PORT}/health ║
╚══════════════════════════════════════╝
  `);
});

export default app;

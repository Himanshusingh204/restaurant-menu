/**
 * server.js — Food Menu Backend API
 *
 * Runs on: http://localhost:3001
 * Database: ./db.json (auto-created if missing)
 */
import 'dotenv/config'; // Load .env file automatically
import express from 'express';
import cors from 'cors';
import fs from 'fs';

const app  = express();
const PORT = process.env.PORT || 3001;
const DB   = './db.json';

// ── Middleware ─────────────────────────────────────────
// In production, you can set origin to your Netlify URL
app.use(cors({
  origin: process.env.FRONTEND_URL || '*', 
  methods: ['GET', 'POST', 'DELETE']
}));
app.use(express.json());

// ── DB Helpers ─────────────────────────────────────────
function readDB() {
  if (!fs.existsSync(DB)) {
    // If DB missing, return empty structure
    return { menu: [] };
  }
  try {
    return JSON.parse(fs.readFileSync(DB, 'utf8'));
  } catch (err) {
    console.error("Error reading DB:", err);
    return { menu: [] };
  }
}

function writeDB(data) {
  fs.writeFileSync(DB, JSON.stringify(data, null, 2));
}

// ── Menu Routes ────────────────────────────────────────

// GET /api/menu — return all menu items
app.get('/api/menu', (req, res) => {
  res.json(readDB().menu);
});

// POST /api/menu — insert new item, or update existing by id
app.post('/api/menu', (req, res) => {
  const db    = readDB();
  const item  = req.body;
  const index = db.menu.findIndex(m => m.id === item.id);
  if (index > -1) db.menu[index] = item;   
  else db.menu.unshift(item);               
  writeDB(db);
  res.json(item);
});

// DELETE /api/menu/:id — remove item by id
app.delete('/api/menu/:id', (req, res) => {
  const db = readDB();
  db.menu  = db.menu.filter(m => m.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// ── Start ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅ Backend running → http://localhost:${PORT}/api/menu\n`);
});

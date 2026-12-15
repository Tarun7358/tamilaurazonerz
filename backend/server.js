import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 4100);
const JWT_SECRET = (process.env.JWT_SECRET || 'aux-dev-secret-change-in-prod').trim();
const FRONTEND_URL = (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/+$/, '');
const BACKEND_URL = (process.env.BACKEND_URL || `http://localhost:${PORT}`).replace(/\/+$/, '');
const GOOGLE_CLIENT_ID = (process.env.GOOGLE_CLIENT_ID || '').trim();
const GOOGLE_CLIENT_SECRET = (process.env.GOOGLE_CLIENT_SECRET || '').trim();
const RAZORPAY_KEY_ID = (process.env.RAZORPAY_KEY_ID || '').trim();
const RAZORPAY_KEY_SECRET = (process.env.RAZORPAY_KEY_SECRET || '').trim();

const SPONSOR_PLANS = {
  bronze: { id: 'bronze', name: 'BRONZE PARTNER', amountInr: 499, cycle: 'monthly' },
  silver: { id: 'silver', name: 'SILVER PARTNER', amountInr: 999, cycle: 'monthly' },
  gold: { id: 'gold', name: 'GOLD PARTNER', amountInr: 1999, cycle: 'monthly' },
  diamond: { id: 'diamond', name: 'DIAMOND PARTNER', amountInr: 3999, cycle: 'monthly' },
  lifetime: { id: 'lifetime', name: 'LIFETIME PARTNER', amountInr: 5999, cycle: 'one-time' },
};
const ADMIN_EMAILS = new Set(
  (process.env.ADMIN_EMAILS || 'rdxyzprvt@gmail.com,auraxtremezofficial@gmail.com')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
);
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'taz.sqlite');

const allowedOrigins = new Set([
  FRONTEND_URL,
  'http://localhost:5173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
]);

const app = express();
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.has(origin) || origin.endsWith('.netlify.app')) {
        return cb(null, true);
      }
      return cb(null, true);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

// SQLite helpers
const db = new sqlite3.Database(DB_PATH);
const run = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
const get = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => (err ? reject(err) : resolve(row)));
  });
const all = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => (err ? reject(err) : resolve(rows)));
  });

async function initDb() {
  await run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      ign TEXT DEFAULT '',
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT,
      google_id TEXT,
      avatar TEXT DEFAULT '',
      role TEXT DEFAULT 'player',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await run(`
    CREATE TABLE IF NOT EXISTS tournaments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      game TEXT DEFAULT 'Free Fire MAX',
      status TEXT DEFAULT 'UPCOMING',
      prize_pool TEXT DEFAULT 'TBD',
      entry_fee TEXT DEFAULT 'Free',
      max_slots INTEGER DEFAULT 48,
      format TEXT DEFAULT 'Squad (4v4)',
      start_date TEXT DEFAULT '',
      rules TEXT DEFAULT '',
      banner_url TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await run(`
    CREATE TABLE IF NOT EXISTS tournament_applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tournament_id INTEGER NOT NULL,
      user_id INTEGER,
      team_name TEXT NOT NULL,
      captain_ign TEXT NOT NULL,
      captain_uid TEXT NOT NULL,
      contact TEXT NOT NULL,
      players_json TEXT DEFAULT '[]',
      status TEXT DEFAULT 'PENDING',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE
    )
  `);
  await run(`
    CREATE TABLE IF NOT EXISTS roster (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ign TEXT NOT NULL,
      real_name TEXT DEFAULT '',
      role TEXT NOT NULL,
      jersey_number TEXT DEFAULT '',
      game TEXT DEFAULT 'Free Fire MAX',
      tagline TEXT DEFAULT '',
      photo_url TEXT DEFAULT '',
      instagram_url TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await run(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT DEFAULT 'sponsor',
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      contact TEXT DEFAULT '',
      subject TEXT DEFAULT '',
      message TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await run(`
    CREATE TABLE IF NOT EXISTS partner_orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_ref TEXT UNIQUE NOT NULL,
      plan_id TEXT NOT NULL,
      plan_name TEXT NOT NULL,
      amount_inr INTEGER NOT NULL,
      billing_cycle TEXT NOT NULL,
      brand_name TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      category TEXT DEFAULT '',
      website_url TEXT DEFAULT '',
      instagram_handle TEXT DEFAULT '',
      logo_url TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      razorpay_order_id TEXT,
      razorpay_payment_id TEXT,
      razorpay_signature TEXT,
      status TEXT DEFAULT 'PENDING',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      paid_at DATETIME
    )
  `);
}

function makeToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: '14d' }
  );
}

function sanitizeUser(u) {
  return {
    id: u.id,
    name: u.name,
    ign: u.ign || '',
    email: u.email,
    avatar: u.avatar || '',
    role: u.role || 'player',
  };
}

async function optionalAuth(req, _res, next) {
  const hdr = req.headers.authorization || '';
  if (hdr.startsWith('Bearer ')) {
    try {
      const payload = jwt.verify(hdr.slice(7), JWT_SECRET);
      const user = await get('SELECT * FROM users WHERE id = ?', [payload.id]);
      if (user) req.user = user;
    } catch {
      // ignore invalid token
    }
  }
  next();
}

async function requireAuth(req, res, next) {
  await optionalAuth(req, res, () => {
    if (!req.user) return res.status(401).json({ error: 'Authentication required' });
    next();
  });
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

// Health
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'taz-esports-api',
    googleAuthConfigured: Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET),
    razorpayConfigured: Boolean(RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET),
    time: new Date().toISOString(),
  });
});

// Auth: Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const name = String(req.body.name || '').trim();
    const ign = String(req.body.ign || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!name || !email || password.length < 6) {
      return res.status(400).json({ error: 'Name, valid email, and password (6+ chars) required.' });
    }
    const existing = await get('SELECT id FROM users WHERE email = ?', [email]);
    if (existing) return res.status(409).json({ error: 'An account with this email already exists.' });
    const hash = await bcrypt.hash(password, 10);
    const role = ADMIN_EMAILS.has(email) ? 'admin' : 'player';
    const r = await run(
      'INSERT INTO users (name, ign, email, password_hash, role) VALUES (?, ?, ?, ?, ?)',
      [name, ign, email, hash, role]
    );
    const user = await get('SELECT * FROM users WHERE id = ?', [r.id]);
    res.status(201).json({ token: makeToken(user), user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Auth: Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const identifier = String(req.body.email || req.body.identifier || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!identifier || !password) {
      return res.status(400).json({ error: 'Email/IGN and password are required.' });
    }
    const user = await get(
      'SELECT * FROM users WHERE lower(email) = ? OR lower(ign) = ?',
      [identifier, identifier]
    );
    if (!user || !user.password_hash) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials.' });
    if (ADMIN_EMAILS.has(user.email.toLowerCase()) && user.role !== 'admin') {
      await run('UPDATE users SET role = ? WHERE id = ?', ['admin', user.id]);
      user.role = 'admin';
    }
    res.json({ token: makeToken(user), user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Auth: Me
app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
});

// Google OAuth 2.0
app.get('/api/auth/google', (req, res) => {
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
    return res.status(503).send(
      '<html><body style="font-family:sans-serif;background:#050505;color:#fff;padding:32px;"><h3>Google Sign-In Not Configured</h3><p>Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in the backend .env file.</p></body></html>'
    );
  }
  const redirectUri = `${BACKEND_URL}/api/auth/google/callback`;
  const params = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    prompt: 'select_account',
  });
  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
});

app.get('/api/auth/google/callback', async (req, res) => {
  try {
    const code = String(req.query.code || '');
    if (!code) return res.redirect(`${FRONTEND_URL}/?auth_error=missing_code`);
    const redirectUri = `${BACKEND_URL}/api/auth/google/callback`;
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: GOOGLE_CLIENT_ID,
        client_secret: GOOGLE_CLIENT_SECRET,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });
    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) {
      return res.redirect(`${FRONTEND_URL}/?auth_error=token_exchange_failed`);
    }
    const profileRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const profile = await profileRes.json();
    const email = String(profile.email || '').toLowerCase();
    if (!email) return res.redirect(`${FRONTEND_URL}/?auth_error=no_email`);
    const role = ADMIN_EMAILS.has(email) ? 'admin' : 'player';
    let user = await get('SELECT * FROM users WHERE lower(email) = ?', [email]);
    if (!user) {
      const ins = await run(
        'INSERT INTO users (name, email, google_id, avatar, role) VALUES (?, ?, ?, ?, ?)',
        [profile.name || email.split('@')[0], email, profile.id || '', profile.picture || '', role]
      );
      user = await get('SELECT * FROM users WHERE id = ?', [ins.id]);
    } else {
      await run('UPDATE users SET google_id = ?, avatar = ?, role = ? WHERE id = ?', [
        profile.id || user.google_id,
        profile.picture || user.avatar,
        ADMIN_EMAILS.has(email) ? 'admin' : user.role,
        user.id,
      ]);
      user = await get('SELECT * FROM users WHERE id = ?', [user.id]);
    }
    const token = makeToken(user);
    res.redirect(`${FRONTEND_URL}/?token=${encodeURIComponent(token)}`);
  } catch {
    res.redirect(`${FRONTEND_URL}/?auth_error=server_error`);
  }
});

// Tournaments
app.get('/api/tournaments', async (req, res) => {
  try {
    const game = String(req.query.game || '').trim();
    const status = String(req.query.status || '').trim();
    const clauses = [];
    const params = [];
    if (game && game !== 'ALL') {
      clauses.push('upper(game) = upper(?)');
      params.push(game);
    }
    if (status && status !== 'ALL') {
      clauses.push('upper(status) = upper(?)');
      params.push(status);
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    const rows = await all(
      `SELECT t.*, (SELECT COUNT(*) FROM tournament_applications a WHERE a.tournament_id = t.id) AS registered_count
       FROM tournaments t ${where} ORDER BY t.created_at DESC`,
      params
    );
    res.json({ tournaments: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/tournaments', requireAuth, requireAdmin, async (req, res) => {
  try {
    const b = req.body || {};
    const title = String(b.title || '').trim();
    if (!title) return res.status(400).json({ error: 'Tournament title is required.' });
    const r = await run(
      `INSERT INTO tournaments (title, game, status, prize_pool, entry_fee, max_slots, format, start_date, rules, banner_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        String(b.game || 'Free Fire MAX').trim(),
        String(b.status || 'OPEN').trim().toUpperCase(),
        String(b.prize_pool || 'TBD').trim(),
        String(b.entry_fee || 'Free').trim(),
        Number(b.max_slots || 48),
        String(b.format || 'Squad (4v4)').trim(),
        String(b.start_date || '').trim(),
        String(b.rules || '').trim(),
        String(b.banner_url || '').trim(),
      ]
    );
    const created = await get('SELECT * FROM tournaments WHERE id = ?', [r.id]);
    res.status(201).json({ tournament: created });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/tournaments/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await get('SELECT * FROM tournaments WHERE id = ?', [id]);
    if (!existing) return res.status(404).json({ error: 'Tournament not found.' });
    const b = req.body || {};
    await run(
      `UPDATE tournaments SET title=?, game=?, status=?, prize_pool=?, entry_fee=?, max_slots=?, format=?, start_date=?, rules=?, banner_url=?
       WHERE id=?`,
      [
        b.title !== undefined ? String(b.title).trim() : existing.title,
        b.game !== undefined ? String(b.game).trim() : existing.game,
        b.status !== undefined ? String(b.status).trim().toUpperCase() : existing.status,
        b.prize_pool !== undefined ? String(b.prize_pool).trim() : existing.prize_pool,
        b.entry_fee !== undefined ? String(b.entry_fee).trim() : existing.entry_fee,
        b.max_slots !== undefined ? Number(b.max_slots) : existing.max_slots,
        b.format !== undefined ? String(b.format).trim() : existing.format,
        b.start_date !== undefined ? String(b.start_date).trim() : existing.start_date,
        b.rules !== undefined ? String(b.rules).trim() : existing.rules,
        b.banner_url !== undefined ? String(b.banner_url).trim() : existing.banner_url,
        id,
      ]
    );
    const updated = await get('SELECT * FROM tournaments WHERE id = ?', [id]);
    res.json({ tournament: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/tournaments/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await run('DELETE FROM tournaments WHERE id = ?', [Number(req.params.id)]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Apply to tournament
app.post('/api/tournaments/:id/apply', optionalAuth, async (req, res) => {
  try {
    const tid = Number(req.params.id);
    const t = await get('SELECT * FROM tournaments WHERE id = ?', [tid]);
    if (!t) return res.status(404).json({ error: 'Tournament not found.' });
    if (String(t.status).toUpperCase() !== 'OPEN' && String(t.status).toUpperCase() !== 'REGISTRATION OPEN') {
      return res.status(400).json({ error: 'Registrations are currently closed for this tournament.' });
    }
    const cnt = await get('SELECT COUNT(*) AS c FROM tournament_applications WHERE tournament_id = ?', [tid]);
    if (cnt && cnt.c >= t.max_slots) {
      return res.status(400).json({ error: 'Tournament slots are full.' });
    }
    const teamName = String(req.body.team_name || '').trim();
    const captainIgn = String(req.body.captain_ign || '').trim();
    const captainUid = String(req.body.captain_uid || '').trim();
    const contact = String(req.body.contact || '').trim();
    const players = Array.isArray(req.body.players) ? req.body.players : [];
    if (!teamName || !captainIgn || !captainUid || !contact) {
      return res.status(400).json({ error: 'Team name, captain IGN, Free Fire UID, and contact are required.' });
    }
    const r = await run(
      `INSERT INTO tournament_applications (tournament_id, user_id, team_name, captain_ign, captain_uid, contact, players_json)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [tid, req.user ? req.user.id : null, teamName, captainIgn, captainUid, contact, JSON.stringify(players)]
    );
    res.status(201).json({ ok: true, applicationId: r.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/tournaments/:id/applications', requireAuth, requireAdmin, async (req, res) => {
  try {
    const rows = await all(
      'SELECT * FROM tournament_applications WHERE tournament_id = ? ORDER BY created_at DESC',
      [Number(req.params.id)]
    );
    res.json({ applications: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/applications/mine', requireAuth, async (req, res) => {
  try {
    const rows = await all(
      `SELECT a.*, t.title AS tournament_title, t.status AS tournament_status
       FROM tournament_applications a
       JOIN tournaments t ON t.id = a.tournament_id
       WHERE a.user_id = ? ORDER BY a.created_at DESC`,
      [req.user.id]
    );
    res.json({ applications: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Roster
app.get('/api/roster', async (_req, res) => {
  try {
    const rows = await all('SELECT * FROM roster ORDER BY id ASC');
    res.json({ players: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/roster', requireAuth, requireAdmin, async (req, res) => {
  try {
    const b = req.body || {};
    const ign = String(b.ign || '').trim();
    const role = String(b.role || 'Rusher').trim();
    if (!ign) return res.status(400).json({ error: 'Player IGN is required.' });
    const r = await run(
      `INSERT INTO roster (ign, real_name, role, jersey_number, game, tagline, photo_url, instagram_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        ign,
        String(b.real_name || '').trim(),
        role,
        String(b.jersey_number || '').trim(),
        String(b.game || 'Free Fire MAX').trim(),
        String(b.tagline || '').trim(),
        String(b.photo_url || '').trim(),
        String(b.instagram_url || '').trim(),
      ]
    );
    const created = await get('SELECT * FROM roster WHERE id = ?', [r.id]);
    res.status(201).json({ player: created });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/roster/:id', requireAuth, requireAdmin, async (req, res) => {
  try {
    await run('DELETE FROM roster WHERE id = ?', [Number(req.params.id)]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Inquiries (Sponsor / Store / Contact)
app.post('/api/inquiries', async (req, res) => {
  try {
    const b = req.body || {};
    const name = String(b.name || '').trim();
    const email = String(b.email || '').trim();
    if (!name || !email) return res.status(400).json({ error: 'Name and email are required.' });
    const r = await run(
      'INSERT INTO inquiries (type, name, email, contact, subject, message) VALUES (?, ?, ?, ?, ?, ?)',
      [
        String(b.type || 'sponsor').trim(),
        name,
        email,
        String(b.contact || '').trim(),
        String(b.subject || '').trim(),
        String(b.message || '').trim(),
      ]
    );
    res.status(201).json({ ok: true, id: r.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/inquiries', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const rows = await all('SELECT * FROM inquiries ORDER BY created_at DESC');
    res.json({ inquiries: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Partner Sponsorship Checkout (Razorpay)
app.post('/api/partners/create-order', async (req, res) => {
  try {
    if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
      return res.status(503).json({ error: 'Razorpay is not configured on the server yet.' });
    }
    const b = req.body || {};
    const planKey = String(b.plan_id || '').trim().toLowerCase();
    const plan = SPONSOR_PLANS[planKey];
    if (!plan) return res.status(400).json({ error: 'Invalid sponsorship plan selected.' });

    const brandName = String(b.brand_name || '').trim();
    const contactName = String(b.contact_name || '').trim();
    const email = String(b.email || '').trim();
    const phone = String(b.phone || '').trim();
    if (!brandName || !contactName || !email || !phone) {
      return res.status(400).json({
        error: 'Brand name, contact name, email, and WhatsApp/phone number are required.',
      });
    }

    const orderRef = `TAZ-PRT-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const authHeader = 'Basic ' + Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64');
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: plan.amountInr * 100,
        currency: 'INR',
        receipt: orderRef,
        notes: {
          order_ref: orderRef,
          plan_id: plan.id,
          plan_name: plan.name,
          brand_name: brandName,
          email,
          phone,
        },
      }),
    });
    const rzpOrder = await rzpRes.json();
    if (!rzpRes.ok || !rzpOrder.id) {
      return res.status(502).json({
        error: (rzpOrder && rzpOrder.error && rzpOrder.error.description) || 'Failed to create Razorpay order.',
      });
    }

    await run(
      `INSERT INTO partner_orders (
        order_ref, plan_id, plan_name, amount_inr, billing_cycle,
        brand_name, contact_name, email, phone, category,
        website_url, instagram_handle, logo_url, notes, razorpay_order_id, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING')`,
      [
        orderRef,
        plan.id,
        plan.name,
        plan.amountInr,
        plan.cycle,
        brandName,
        contactName,
        email,
        phone,
        String(b.category || '').trim(),
        String(b.website_url || '').trim(),
        String(b.instagram_handle || '').trim(),
        String(b.logo_url || '').trim(),
        String(b.notes || '').trim(),
        rzpOrder.id,
      ]
    );

    res.status(201).json({
      orderRef,
      keyId: RAZORPAY_KEY_ID,
      razorpayOrderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      plan,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/partners/verify-payment', async (req, res) => {
  try {
    const orderRef = String(req.body.orderRef || '').trim();
    const razorpayOrderId = String(req.body.razorpay_order_id || '').trim();
    const razorpayPaymentId = String(req.body.razorpay_payment_id || '').trim();
    const razorpaySignature = String(req.body.razorpay_signature || '').trim();

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return res.status(400).json({ error: 'Missing payment verification fields.' });
    }
    const order = await get(
      'SELECT * FROM partner_orders WHERE razorpay_order_id = ? OR order_ref = ?',
      [razorpayOrderId, orderRef]
    );
    if (!order) return res.status(404).json({ error: 'Partner order not found.' });

    const expected = crypto
      .createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest('hex');

    if (expected !== razorpaySignature) {
      await run('UPDATE partner_orders SET status = ? WHERE id = ?', ['FAILED', order.id]);
      return res.status(400).json({ error: 'Invalid payment signature.' });
    }

    await run(
      `UPDATE partner_orders
       SET status = 'PAID', razorpay_payment_id = ?, razorpay_signature = ?, paid_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [razorpayPaymentId, razorpaySignature, order.id]
    );
    const updated = await get('SELECT * FROM partner_orders WHERE id = ?', [order.id]);
    res.json({ ok: true, order: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/partners/orders', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const rows = await all('SELECT * FROM partner_orders ORDER BY created_at DESC');
    res.json({ orders: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

initDb()
  .then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`[taz-esports-api] listening on http://0.0.0.0:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to init DB:', err);
    process.exit(1);
  });


require('dotenv').config();

const express = require('express');
const session = require('express-session');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    'postgresql://postgres:postgres@localhost:5432/sladkaya_zhizn',
});

// --------------- middleware ---------------

app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || 'sladkaya-zhizn-secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 24 * 60 * 60 * 1000 },
  })
);

// Serve static files from project root (css, js, images, html)
app.use(express.static(path.join(__dirname)));

// --------------- helpers ---------------

function requireStaff(req, res, next) {
  if (!req.session.staff) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }
  next();
}

// --------------- routes ---------------

// Pages
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/staff', (_req, res) => {
  res.sendFile(path.join(__dirname, 'staff.html'));
});

// ---------- Customer login ----------

app.post('/api/login', async (req, res) => {
  try {
    const { name, branch_id } = req.body;
    if (!name || !branch_id) {
      return res.status(400).json({ ok: false, error: 'name and branch_id required' });
    }

    const { rows } = await pool.query('SELECT id, name FROM branches WHERE id = $1', [branch_id]);
    if (rows.length === 0) {
      return res.status(404).json({ ok: false, error: 'Branch not found' });
    }

    const branch = rows[0];
    req.session.customer = { name, branch_id: branch.id };
    res.json({ ok: true, customer: { name, branch_id: branch.id, branch_name: branch.name } });
  } catch (err) {
    console.error('POST /api/login error:', err);
    res.status(500).json({ ok: false, error: 'Server error' });
  }
});

// ---------- Staff login ----------

app.post('/api/staff/login', async (req, res) => {
  try {
    const { password, branch_id } = req.body;
    if (!password || !branch_id) {
      return res.status(400).json({ ok: false, error: 'password and branch_id required' });
    }

    const { rows } = await pool.query('SELECT id, name, staff_password FROM branches WHERE id = $1', [branch_id]);
    if (rows.length === 0) {
      return res.status(404).json({ ok: false, error: 'Branch not found' });
    }

    const branch = rows[0];
    const bcrypt = require('bcryptjs');
    const match = await bcrypt.compare(password, branch.staff_password);
    if (!match) {
      return res.status(401).json({ ok: false, error: 'Invalid password' });
    }

    req.session.staff = { branch_id: branch.id, branch_name: branch.name };
    res.json({ ok: true, branch_name: branch.name });
  } catch (err) {
    console.error('POST /api/staff/login error:', err);
    res.status(500).json({ ok: false, error: 'Server error' });
  }
});

// ---------- Staff session check ----------

app.get('/api/staff/check', requireStaff, (_req, res) => {
  res.json({ ok: true });
});

// ---------- Branches ----------

app.get('/api/branches', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT id, name, address FROM branches ORDER BY id');
    res.json(rows);
  } catch (err) {
    console.error('GET /api/branches error:', err);
    res.status(500).json({ ok: false, error: 'Server error' });
  }
});

// ---------- Orders ----------

app.post('/api/orders', async (req, res) => {
  const client = await pool.connect();
  try {
    const { items, order_type, customer_name, branch_id } = req.body;

    if (!items || !items.length || !order_type || !customer_name || !branch_id) {
      return res.status(400).json({ ok: false, error: 'Missing required fields' });
    }

    const total = items.reduce((sum, i) => sum + i.price * (i.qty || 1), 0);

    await client.query('BEGIN');

    const orderResult = await client.query(
      `INSERT INTO orders (customer_name, branch_id, order_type, total)
       VALUES ($1, $2, $3, $4) RETURNING id`,
      [customer_name, branch_id, order_type, total]
    );
    const order_id = orderResult.rows[0].id;

    for (const item of items) {
      await client.query(
        `INSERT INTO order_items (order_id, item_name, price, quantity)
         VALUES ($1, $2, $3, $4)`,
        [order_id, item.name, item.price, item.qty || 1]
      );
    }

    await client.query('COMMIT');
    res.json({ ok: true, order_id });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('POST /api/orders error:', err);
    res.status(500).json({ ok: false, error: 'Server error' });
  } finally {
    client.release();
  }
});

// ---------- Staff: list orders ----------

app.get('/api/staff/orders', requireStaff, async (req, res) => {
  try {
    const branch_id = req.query.branch_id;
    if (!branch_id) {
      return res.status(400).json({ ok: false, error: 'branch_id required' });
    }

    const { rows: orders } = await pool.query(
      `SELECT id, customer_name, order_type, status, total, created_at
       FROM orders
       WHERE branch_id = $1
       ORDER BY created_at DESC`,
      [branch_id]
    );

    // Fetch items for each order
    for (const order of orders) {
      const { rows: items } = await pool.query(
        `SELECT item_name AS name, price, quantity AS qty
         FROM order_items
         WHERE order_id = $1`,
        [order.id]
      );
      order.items = items;
    }

    res.json(orders);
  } catch (err) {
    console.error('GET /api/staff/orders error:', err);
    res.status(500).json({ ok: false, error: 'Server error' });
  }
});

// ---------- Staff: update order status ----------

app.patch('/api/staff/orders/:id/status', requireStaff, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowed = ['preparing', 'ready', 'completed', 'cancelled'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ ok: false, error: 'Invalid status' });
    }

    const { rowCount } = await pool.query(
      'UPDATE orders SET status = $1 WHERE id = $2',
      [status, id]
    );

    if (rowCount === 0) {
      return res.status(404).json({ ok: false, error: 'Order not found' });
    }

    res.json({ ok: true });
  } catch (err) {
    console.error('PATCH /api/staff/orders/:id/status error:', err);
    res.status(500).json({ ok: false, error: 'Server error' });
  }
});

// --------------- start ---------------

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});

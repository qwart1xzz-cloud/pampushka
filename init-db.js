require('dotenv').config();

const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    'postgresql://postgres:postgres@localhost:5432/sladkaya_zhizn',
});

async function main() {
  const client = await pool.connect();

  try {
    console.log('Создание таблиц...');

    await client.query(`
      CREATE TABLE IF NOT EXISTS branches (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          address VARCHAR(255) NOT NULL,
          staff_password VARCHAR(255) NOT NULL
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS orders (
          id SERIAL PRIMARY KEY,
          customer_name VARCHAR(255) NOT NULL,
          branch_id INTEGER REFERENCES branches(id),
          order_type VARCHAR(50) NOT NULL,
          status VARCHAR(50) DEFAULT 'new',
          total INTEGER NOT NULL,
          created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS order_items (
          id SERIAL PRIMARY KEY,
          order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
          item_name VARCHAR(255) NOT NULL,
          price INTEGER NOT NULL,
          quantity INTEGER NOT NULL DEFAULT 1
      );
    `);

    console.log('Таблицы созданы успешно.');

    // Insert default branch if none exist
    const { rows } = await client.query('SELECT COUNT(*)::int AS cnt FROM branches');
    if (rows[0].cnt === 0) {
      const hash = await bcrypt.hash('admin123', 10);
      await client.query(
        `INSERT INTO branches (name, address, staff_password)
         VALUES ($1, $2, $3)`,
        ['Сладкая жизнь — Сарайшык', 'Сарайшык, 8', hash]
      );
      console.log('Добавлен филиал по умолчанию: Сладкая жизнь — Сарайшык');
    } else {
      console.log('Филиалы уже существуют, пропуск вставки.');
    }

    console.log('Инициализация БД завершена.');
  } catch (err) {
    console.error('Ошибка инициализации БД:', err);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

main();

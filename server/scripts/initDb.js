const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'nimap.db');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    CategoryId INTEGER PRIMARY KEY AUTOINCREMENT,
    CategoryName TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS products (
    ProductId INTEGER PRIMARY KEY AUTOINCREMENT,
    ProductName TEXT NOT NULL,
    CategoryId INTEGER,
    FOREIGN KEY (CategoryId) REFERENCES categories(CategoryId)
  );

  CREATE INDEX IF NOT EXISTS idx_products_category ON products(CategoryId);
`);

const categoryCount = db.prepare('SELECT COUNT(*) as c FROM categories').get().c;
if (categoryCount === 0) {
  db.prepare("INSERT INTO categories (CategoryName) VALUES ('Electronics')").run();
  db.prepare("INSERT INTO categories (CategoryName) VALUES ('Clothing')").run();
  db.prepare("INSERT INTO categories (CategoryName) VALUES ('Books')").run();
  const catIds = [1, 2, 3];
  for (let i = 1; i <= 25; i++) {
    db.prepare('INSERT INTO products (ProductName, CategoryId) VALUES (?, ?)').run(`Sample Product ${i}`, catIds[(i - 1) % 3]);
  }
  console.log('Sample categories and products inserted.');
}

db.close();
console.log('Database initialized at', dbPath);

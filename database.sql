CREATE TABLE IF NOT EXISTS categories (
  CategoryId   INTEGER PRIMARY KEY AUTOINCREMENT,
  CategoryName TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  ProductId   INTEGER PRIMARY KEY AUTOINCREMENT,
  ProductName TEXT NOT NULL,
  CategoryId  INTEGER,
  FOREIGN KEY (CategoryId) REFERENCES categories(CategoryId)
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(CategoryId);

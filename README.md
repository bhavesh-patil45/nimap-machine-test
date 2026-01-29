# Nimap Machine Test - Node.js + Angular + RDBMS

Category Master and Product Master with full CRUD operations. Product list displays **ProductId**, **ProductName**, **CategoryName**, **CategoryId** with **server-side pagination** (records fetched from DB per page size).

## Task checklist (what is being tested)

| Requirement | Done |
|-------------|------|
| Backend: Node.js | ✓ `server.js` + Express |
| Frontend: Angular OR view engine (EJS/Vash) | ✓ Angular |
| Database: RDBMS only (no MongoDB) | ✓ SQLite (RDBMS); schema in `database.sql` |
| **1. Category Master (CRUD)** | ✓ One page: Add, View list, Edit, Delete |
| **2. Product Master (CRUD)** | ✓ One page: Add with category dropdown, View, Edit, Delete |
| **3. Product list: ProductId, ProductName, CategoryId, CategoryName** | ✓ JOIN in SQL (`products` + `categories`) |
| **4. Server-side pagination** | ✓ Backend uses `LIMIT` / `OFFSET`; fetches only required rows per page |
| Database relations (product → category) | ✓ `CategoryId` FK, JOIN in product list |
| Clean structure | ✓ `server.js`, `routes/`, `database.sql`, `README.md` |

## Tech Stack

- **Backend:** Node.js, Express
- **Frontend:** Angular 18 (standalone)
- **Database:** SQLite (RDBMS) via `better-sqlite3`

## Prerequisites

- **Node.js 18+** and npm (run `node -v` to check)
- (Optional) Git for sharing via GitHub

> If `npm install` fails with cache errors, run it in a normal terminal (outside sandbox) or clear npm cache: `npm cache clean --force`

## Setup & Run

### 1. Install dependencies

```bash
# From project root
npm install
cd client
npm install
cd ..
```

Or in one go:

```bash
npm run install:all
```

### 2. Initialize database

```bash
npm run db:init
```

This creates `server/data/nimap.db` with `categories` and `products` tables and sample data.

### 3. Run the application

**Option A – API + Angular dev server (recommended for development)**

- Terminal 1 – start backend:
  ```bash
  npm start
  ```
  Backend runs at http://localhost:3000

- Terminal 2 – start Angular:
  ```bash
  npm run client
  ```
  Angular runs at http://localhost:4200 with proxy to `/api` → backend. Open http://localhost:4200 in the browser.

**Option B – Production-style (single server)**

- Build Angular:
  ```bash
  npm run client:build
  ```
- Start server (serves API + Angular static files):
  ```bash
  npm start
  ```
  Open http://localhost:3000

## API Endpoints

### Categories

- `GET /api/categories` – list all
- `GET /api/categories/:id` – get one
- `POST /api/categories` – create (`{ "CategoryName": "..." }`)
- `PUT /api/categories/:id` – update
- `DELETE /api/categories/:id` – delete

### Products (with pagination)

- `GET /api/products?page=1&pageSize=10` – list with server-side pagination (e.g. page 9, size 10 → records 90–100)
- Response: `{ data: Product[], pagination: { page, pageSize, total, totalPages } }`
- `GET /api/products/:id` – get one (includes CategoryName, CategoryId)
- `POST /api/products` – create (`{ "ProductName": "...", "CategoryId": 1 }`)
- `PUT /api/products/:id` – update
- `DELETE /api/products/:id` – delete

## Features

1. **Category Master** – CRUD; list shows CategoryId, CategoryName.
2. **Product Master** – CRUD; product belongs to a category. List shows **ProductId**, **ProductName**, **CategoryName**, **CategoryId**.
3. **Server-side pagination** – only the current page of products is loaded from the DB (e.g. page size 10, page 9 → rows 90–100).

## Sharing via GitHub

1. Create a new repository on GitHub.
2. From project root:
   ```bash
   git init
   git add .
   git commit -m "Nimap Machine Test - Category & Product Master"
   git remote add origin <your-repo-url>
   git branch -M main
   git push -u origin main
   ```
3. Share the repository link (e.g. for submission to sushmitadesai@nimapinfotech.com).

## Database

- File: `server/data/nimap.db` (SQLite).
- To switch to MySQL/PostgreSQL, replace `server/db.js` and use the same table schema; API routes remain unchanged.

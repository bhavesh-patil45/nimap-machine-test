const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const categoryRoutes = require('./routes/categories');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;
const clientDist = path.join(__dirname, '../client/dist/client');
const indexHtml = path.join(clientDist, 'index.html');
const clientBuilt = fs.existsSync(indexHtml);

app.use(cors());
app.use(express.json());

if (clientBuilt) {
  app.use(express.static(clientDist));
}

app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) return;
  if (clientBuilt) {
    res.sendFile(indexHtml);
  } else {
    res.status(404).send(
      'Angular app not built. Run "npm run client:build" then restart, or use "npm run client" for dev (http://localhost:4200). API: /api/categories, /api/products'
    );
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  if (!clientBuilt) console.log('Tip: Run "npm run client:build" to serve the app from this server, or "npm run client" for dev server.');
});

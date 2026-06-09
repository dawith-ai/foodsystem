// server/index.js - 메인 Express 서버
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/business', require('./routes/business'));
app.use('/api/stores', require('./routes/stores'));
app.use('/api/notices', require('./routes/notices'));
app.use('/api/reports', require('./routes/reports'));

// Meta routes (categories, certifications, allergens)
app.get('/api/categories', (req, res) => {
  const { readCollection } = require('./db/database');
  res.json(readCollection('categories'));
});
app.get('/api/certifications', (req, res) => {
  const { readCollection } = require('./db/database');
  res.json(readCollection('certifications'));
});
app.get('/api/allergens', (req, res) => {
  const { readCollection } = require('./db/database');
  res.json(readCollection('allergens'));
});

// Server time
app.get('/api/server-time', (req, res) => {
  const now = new Date();
  res.json({
    server_dtime: now.toISOString(),
    server_date: now.toISOString().slice(0, 10).replace(/-/g, '')
  });
});

// Static files
app.use(express.static(path.join(__dirname, '../public')));

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🚀 MFS 식자재 수발주 시스템`);
  console.log(`📡 서버 주소: http://localhost:${PORT}`);
  console.log(`🔑 관리자: admin / 1234`);
  console.log(`👤 일반 사용자: user01 / 1234\n`);
});

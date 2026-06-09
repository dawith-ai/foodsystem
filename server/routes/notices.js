// server/routes/notices.js - 게시판
const express = require('express');
const router = express.Router();
const { readCollection, writeCollection, nextId } = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, (req, res) => {
  const list = readCollection('notices');
  res.json(list.sort((a, b) => b.id - a.id));
});

router.get('/:id', authMiddleware, (req, res) => {
  const list = readCollection('notices');
  const item = list.find(n => n.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: '없습니다.' });
  item.views = (item.views || 0) + 1;
  writeCollection('notices', list);
  res.json(item);
});

router.post('/', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  const list = readCollection('notices');
  const item = { id: nextId(list), ...req.body, author: req.user.user_name, created_at: new Date().toISOString().slice(0, 10), views: 0 };
  list.push(item);
  writeCollection('notices', list);
  res.status(201).json(item);
});

router.put('/:id', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  const list = readCollection('notices');
  const idx = list.findIndex(n => n.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: '없습니다.' });
  list[idx] = { ...list[idx], ...req.body };
  writeCollection('notices', list);
  res.json(list[idx]);
});

router.delete('/:id', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  let list = readCollection('notices');
  list = list.filter(n => n.id !== parseInt(req.params.id));
  writeCollection('notices', list);
  res.json({ message: '삭제되었습니다.' });
});

module.exports = router;

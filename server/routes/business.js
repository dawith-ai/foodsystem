// server/routes/business.js - 고객사 관리
const express = require('express');
const router = express.Router();
const { readCollection, writeCollection, nextId } = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, (req, res) => res.json(readCollection('business')));

router.post('/', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  const list = readCollection('business');
  const item = { ...req.body };
  list.push(item);
  writeCollection('business', list);
  res.status(201).json(item);
});

router.put('/:code', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  const list = readCollection('business');
  const idx = list.findIndex(b => b.business_code === req.params.code);
  if (idx === -1) return res.status(404).json({ error: '없습니다.' });
  list[idx] = { ...list[idx], ...req.body };
  writeCollection('business', list);
  res.json(list[idx]);
});

router.delete('/:code', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  let list = readCollection('business');
  list = list.filter(b => b.business_code !== req.params.code);
  writeCollection('business', list);
  res.json({ message: '삭제되었습니다.' });
});

module.exports = router;

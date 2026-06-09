// server/routes/stores.js - 공급업체(1상회) 관리
const express = require('express');
const router = express.Router();
const { readCollection, writeCollection } = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, (req, res) => res.json(readCollection('stores')));

router.post('/', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  const list = readCollection('stores');
  list.push(req.body);
  writeCollection('stores', list);
  res.status(201).json(req.body);
});

router.put('/:code', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  const list = readCollection('stores');
  const idx = list.findIndex(s => s.business_code === req.params.code);
  if (idx === -1) return res.status(404).json({ error: '없습니다.' });
  list[idx] = { ...list[idx], ...req.body };
  writeCollection('stores', list);
  res.json(list[idx]);
});

router.delete('/:code', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  let list = readCollection('stores');
  list = list.filter(s => s.business_code !== req.params.code);
  writeCollection('stores', list);
  res.json({ message: '삭제되었습니다.' });
});

module.exports = router;

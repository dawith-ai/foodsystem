// server/routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { readCollection } = require('../db/database');
const { SECRET } = require('../middleware/auth');

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { user_id, password } = req.body;
  if (!user_id || !password) return res.status(400).json({ error: '아이디와 비밀번호를 입력하세요.' });

  const users = readCollection('users');
  const user = users.find(u => u.user_id === user_id);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: '아이디 또는 비밀번호가 올바르지 않습니다.' });
  }

  const token = jwt.sign(
    { id: user.id, user_id: user.user_id, user_name: user.user_name, role: user.role, business_code: user.business_code },
    SECRET, { expiresIn: '8h' }
  );
  res.json({ token, user: { id: user.id, user_id: user.user_id, user_name: user.user_name, role: user.role, business_code: user.business_code } });
});

// POST /api/auth/logout
router.post('/logout', (req, res) => res.json({ message: '로그아웃 되었습니다.' }));

module.exports = router;

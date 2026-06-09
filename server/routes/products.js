// server/routes/products.js
const express = require('express');
const router = express.Router();
const { readCollection, writeCollection, nextId } = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

// GET /api/products - 상품 목록 조회 (검색 포함)
router.get('/', authMiddleware, (req, res) => {
  let products = readCollection('products');
  const { product_name, sort_id, store_code, maker, certification_code, allergy_code, chk_favorite, business_code } = req.query;

  if (product_name) {
    const kw = product_name.toLowerCase();
    products = products.filter(p => p.product_name.toLowerCase().includes(kw) || p.standard_name.toLowerCase().includes(kw) || p.product_code.toLowerCase().includes(kw));
  }
  if (sort_id) {
    const ids = sort_id.split(',');
    products = products.filter(p => ids.includes(String(p.sort_id)));
  }
  if (store_code) {
    const codes = store_code.split(',');
    products = products.filter(p => codes.includes(p.store_code));
  }
  if (maker) {
    const makers = maker.split(',');
    products = products.filter(p => makers.some(m => p.maker.includes(m)));
  }
  if (certification_code) {
    const certs = certification_code.split(',');
    products = products.filter(p => certs.some(c => (p.certification_codes || []).includes(c)));
  }
  if (allergy_code) {
    const allergens = allergy_code.split(',');
    products = products.filter(p => allergens.some(a => (p.allergy_codes || []).includes(a)));
  }

  res.json(products);
});

// GET /api/products/:code - 단일 상품 조회
router.get('/:code', authMiddleware, (req, res) => {
  const products = readCollection('products');
  const p = products.find(p => p.product_code === req.params.code);
  if (!p) return res.status(404).json({ error: '상품을 찾을 수 없습니다.' });
  res.json(p);
});

// POST /api/products - 상품 등록
router.post('/', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  const products = readCollection('products');
  const newProduct = { ...req.body, seq: nextId(products) };
  products.push(newProduct);
  writeCollection('products', products);
  res.status(201).json(newProduct);
});

// PUT /api/products/:code - 상품 수정
router.put('/:code', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  const products = readCollection('products');
  const idx = products.findIndex(p => p.product_code === req.params.code);
  if (idx === -1) return res.status(404).json({ error: '상품을 찾을 수 없습니다.' });
  products[idx] = { ...products[idx], ...req.body };
  writeCollection('products', products);
  res.json(products[idx]);
});

// DELETE /api/products/:code - 상품 삭제
router.delete('/:code', authMiddleware, (req, res) => {
  if (req.user.role !== 'C001') return res.status(403).json({ error: '권한이 없습니다.' });
  let products = readCollection('products');
  const len = products.length;
  products = products.filter(p => p.product_code !== req.params.code);
  if (products.length === len) return res.status(404).json({ error: '상품을 찾을 수 없습니다.' });
  writeCollection('products', products);
  res.json({ message: '삭제되었습니다.' });
});

// GET /api/products/meta/categories
router.get('/meta/categories', authMiddleware, (req, res) => res.json(readCollection('categories')));
router.get('/meta/certifications', authMiddleware, (req, res) => res.json(readCollection('certifications')));
router.get('/meta/allergens', authMiddleware, (req, res) => res.json(readCollection('allergens')));

module.exports = router;

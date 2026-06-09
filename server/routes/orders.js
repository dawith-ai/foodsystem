// server/routes/orders.js
const express = require('express');
const router = express.Router();
const { readCollection, writeCollection, nextId } = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

// GET /api/orders - 주문 목록
router.get('/', authMiddleware, (req, res) => {
  let orders = readCollection('orders');
  const { business_code } = req.query;
  if (business_code) orders = orders.filter(o => o.business_code === business_code);
  else if (req.user.role !== 'C001') orders = orders.filter(o => o.business_code === req.user.business_code);
  res.json(orders);
});

// GET /api/orders/:order_id - 주문 상세(헤더+아이템)
router.get('/:order_id', authMiddleware, (req, res) => {
  const orders = readCollection('orders');
  const order = orders.find(o => o.order_id === req.params.order_id);
  if (!order) return res.status(404).json({ error: '주문을 찾을 수 없습니다.' });

  const items = readCollection('order_items').filter(i => i.order_id === req.params.order_id);

  // 통계 계산
  const totalPrice = items.reduce((s, i) => s + (i.total_price || 0), 0);
  const totalTax = items.reduce((s, i) => s + (i.add_tax || 0), 0);
  const grandTotal = totalPrice + totalTax;
  const orderCount = items.length;

  res.json({ ...order, items, totalPrice, totalTax, grandTotal, orderCount });
});

// POST /api/orders - 주문 생성
router.post('/', authMiddleware, (req, res) => {
  const orders = readCollection('orders');
  const today = new Date().toISOString().slice(0, 10);
  const newId = `ORD${today.replace(/-/g, '')}${String(Date.now()).slice(-3)}`;
  const newOrder = {
    order_id: newId,
    order_name: req.body.order_name || `${req.body.housing_date} 주문`,
    business_code: req.user.role === 'C001' ? (req.body.business_code || req.user.business_code) : req.user.business_code,
    housing_date: req.body.housing_date,
    order_date: today,
    status: 'active',
    remark: req.body.remark || ''
  };
  orders.push(newOrder);
  writeCollection('orders', orders);
  res.status(201).json(newOrder);
});

// PUT /api/orders/:order_id - 주문 헤더 수정
router.put('/:order_id', authMiddleware, (req, res) => {
  const orders = readCollection('orders');
  const idx = orders.findIndex(o => o.order_id === req.params.order_id);
  if (idx === -1) return res.status(404).json({ error: '주문을 찾을 수 없습니다.' });
  orders[idx] = { ...orders[idx], ...req.body };
  writeCollection('orders', orders);
  res.json(orders[idx]);
});

// DELETE /api/orders/:order_id - 주문 삭제
router.delete('/:order_id', authMiddleware, (req, res) => {
  let orders = readCollection('orders');
  orders = orders.filter(o => o.order_id !== req.params.order_id);
  let items = readCollection('order_items');
  items = items.filter(i => i.order_id !== req.params.order_id);
  writeCollection('orders', orders);
  writeCollection('order_items', items);
  res.json({ message: '삭제되었습니다.' });
});

// POST /api/orders/:order_id/items - 주문 상품 추가 (담기)
router.post('/:order_id/items', authMiddleware, (req, res) => {
  const { order_id } = req.params;
  const items = readCollection('order_items');
  const products = readCollection('products');

  const bodyItems = Array.isArray(req.body) ? req.body : [req.body];
  const added = [];

  for (const item of bodyItems) {
    const product = products.find(p => p.product_code === item.product_code);
    if (!product) continue;

    // 단가 계산
    const unitPrice = product.unit_price;
    const addTax = product.taxation_yn === 'Y' ? Math.floor((unitPrice / 1.1 * 0.1)) : 0;
    const realPrice = product.taxation_yn === 'Y' ? Math.floor(unitPrice - addTax) : unitPrice;
    const orderCount = item.order_count || 0;
    const totalPrice = realPrice * orderCount;

    const newItem = {
      id: nextId(items),
      order_id,
      product_code: product.product_code,
      product_name: product.product_name,
      standard_name: product.standard_name,
      unit_id_name: product.unit_id_name,
      order_count: orderCount,
      unit_price: realPrice,
      add_tax: addTax,
      total_price: totalPrice,
      status: '주문완료',
      remark1: '',
      report_yn: 'N',
      bargain_no: product.bargain_no,
      lead_time: product.full_lead_time,
      store: product.store_code,
      sp_unit_yn: product.special_unit_price_yn
    };
    items.push(newItem);
    added.push(newItem);
  }

  writeCollection('order_items', items);
  res.status(201).json(added);
});

// PUT /api/orders/:order_id/items/:item_id - 주문 상품 수정 (수량 등)
router.put('/:order_id/items/:item_id', authMiddleware, (req, res) => {
  const items = readCollection('order_items');
  const idx = items.findIndex(i => i.id === parseInt(req.params.item_id) && i.order_id === req.params.order_id);
  if (idx === -1) return res.status(404).json({ error: '주문 상품을 찾을 수 없습니다.' });

  const updated = { ...items[idx], ...req.body };
  updated.total_price = updated.unit_price * updated.order_count;
  items[idx] = updated;
  writeCollection('order_items', items);
  res.json(items[idx]);
});

// DELETE /api/orders/:order_id/items/:item_id - 주문 상품 삭제
router.delete('/:order_id/items/:item_id', authMiddleware, (req, res) => {
  let items = readCollection('order_items');
  const len = items.length;
  items = items.filter(i => !(i.id === parseInt(req.params.item_id) && i.order_id === req.params.order_id));
  if (items.length === len) return res.status(404).json({ error: '주문 상품을 찾을 수 없습니다.' });
  writeCollection('order_items', items);
  res.json({ message: '삭제되었습니다.' });
});

// DELETE /api/orders/:order_id/items - 전체 아이템 삭제
router.delete('/:order_id/items', authMiddleware, (req, res) => {
  let items = readCollection('order_items');
  items = items.filter(i => i.order_id !== req.params.order_id);
  writeCollection('order_items', items);
  res.json({ message: '전체 삭제되었습니다.' });
});

// GET /api/orders/:order_id/stats - 주문 통계
router.get('/:order_id/stats', authMiddleware, (req, res) => {
  const items = readCollection('order_items').filter(i => i.order_id === req.params.order_id);
  const totalPrice = items.reduce((s, i) => s + (i.unit_price * i.order_count || 0), 0);
  const totalTax = items.reduce((s, i) => s + (i.add_tax || 0), 0);
  res.json({ orderCount: items.length, totalPrice, totalTax, grandTotal: totalPrice + totalTax });
});

module.exports = router;

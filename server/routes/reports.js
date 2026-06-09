// server/routes/reports.js - 보고서
const express = require('express');
const router = express.Router();
const { readCollection } = require('../db/database');
const { authMiddleware } = require('../middleware/auth');

// GET /api/reports/order-summary?from=&to=&business_code=
router.get('/order-summary', authMiddleware, (req, res) => {
  const { from, to, business_code } = req.query;
  let orders = readCollection('orders');
  let items = readCollection('order_items');
  const products = readCollection('products');

  if (from) orders = orders.filter(o => o.housing_date >= from);
  if (to) orders = orders.filter(o => o.housing_date <= to);
  if (business_code) orders = orders.filter(o => o.business_code === business_code);
  else if (req.user.role !== 'C001') orders = orders.filter(o => o.business_code === req.user.business_code);

  const orderIds = new Set(orders.map(o => o.order_id));
  items = items.filter(i => orderIds.has(i.order_id));

  const summary = items.map(i => {
    const order = orders.find(o => o.order_id === i.order_id);
    return {
      order_id: i.order_id,
      housing_date: order?.housing_date,
      product_name: i.product_name,
      standard_name: i.standard_name,
      unit_id_name: i.unit_id_name,
      order_count: i.order_count,
      unit_price: i.unit_price,
      add_tax: i.add_tax,
      total_price: i.total_price,
      status: i.status,
    };
  });

  const totalPrice = summary.reduce((s, i) => s + (i.total_price || 0), 0);
  const totalTax = summary.reduce((s, i) => s + (i.add_tax || 0), 0);

  res.json({ items: summary, totalPrice, totalTax, grandTotal: totalPrice + totalTax, count: summary.length });
});

// GET /api/reports/price-list - 단가현황
router.get('/price-list', authMiddleware, (req, res) => {
  const products = readCollection('products');
  res.json(products.map(p => ({
    product_code: p.product_code,
    product_name: p.product_name,
    standard_name: p.standard_name,
    unit_id_name: p.unit_id_name,
    unit_price: p.unit_price,
    taxation_yn: p.taxation_yn,
    origin: p.origin,
    maker: p.maker,
    sort_id: p.sort_id,
  })));
});

module.exports = router;

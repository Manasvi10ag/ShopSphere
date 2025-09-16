const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const verifyToken = require('../middleware/auth');

router.post('/', verifyToken, async (req, res) => {
  try {
    const { items, total } = req.body;
    if (!items || !items.length) return res.status(400).json({ msg: 'Cart is empty' });

    const order = new Order({
      user: req.userId,
      items: items.map(i => ({ product: i.productId, quantity: i.quantity })),
      total
    });

    await order.save();
    res.json({ msg: 'Order placed', orderId: order._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

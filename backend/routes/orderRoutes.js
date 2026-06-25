const express = require('express');
const {
  createOrder,
  getOrders,
  getOrderById,
  getUserOrders,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/', protect, admin, getOrders);
router.get('/mine', protect, getUserOrders);
router.get('/:id', protect, getOrderById);

module.exports = router;

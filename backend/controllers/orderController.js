const Order = require('../models/Order');
const Product = require('../models/Product');

const createOrder = async (req, res) => {
  const { items } = req.body;

  if (!items || !items.length) {
    return res.status(400).json({ message: 'No items in cart' });
  }

  const orderItems = await Promise.all(
    items.map(async (item) => {
      const product = await Product.findById(item.product);
      if (!product) {
        throw new Error('Product not found');
      }
      return {
        product: product._id,
        quantity: item.quantity,
      };
    })
  );

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = new Order({
    buyer: req.user._id,
    products: orderItems,
    totalPrice,
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
};

const getOrders = async (req, res) => {
  const orders = await Order.find({}).populate('buyer', 'name email');
  res.json(orders);
};

const getUserOrders = async (req, res) => {
  const orders = await Order.find({ buyer: req.user._id }).populate('products.product', 'name price image');
  res.json(orders);
};

const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate('buyer', 'name email')
    .populate('products.product', 'name price image');
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
};

module.exports = { createOrder, getOrders, getOrderById, getUserOrders };

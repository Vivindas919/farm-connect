const Product = require('../models/Product');

const getProducts = async (req, res) => {
  const searchQuery = req.query.search
    ? { name: { $regex: req.query.search, $options: 'i' } }
    : {};

  const products = await Product.find(searchQuery).populate('farmer', 'name email');
  res.json(products);
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('farmer', 'name email');
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

const createProduct = async (req, res) => {
  const { name, description, price, quantity, category } = req.body;
  const product = new Product({
    name,
    description,
    price,
    quantity,
    category,
    farmer: req.user._id,
    image: req.file ? `/${req.file.path}` : req.body.image || '',
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};

const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  if (req.file) {
    product.image = `/${req.file.path}`;
  }

  product.name = req.body.name || product.name;
  product.description = req.body.description || product.description;
  product.price = req.body.price || product.price;
  product.quantity = req.body.quantity || product.quantity;
  product.category = req.body.category || product.category;

  const updatedProduct = await product.save();
  res.json(updatedProduct);
};

const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    await product.remove();
    res.json({ message: 'Product removed' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };

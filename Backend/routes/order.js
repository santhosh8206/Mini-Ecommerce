const express = require('express');
const { createOrder } = require('../controllers/orderController');
const router = express.Router();

const Order = require('../models/orderModels');

// Create Order (Preserving legacy createOrder if needed, but upgrading to requested logic)
router.post("/order", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
  } catch(err) {
    res.status(500).json({message: err.message});
  }
});

// Get Orders (Admin)
router.get("/admin/orders", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('products.productId', 'name image price')
      .sort({ orderDate: -1 });
    res.json(orders);
  } catch(err) {
    res.status(500).json({message: err.message});
  }
});

// Update Status
router.put("/admin/order/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(order);
  } catch(err) {
    res.status(500).json({message: err.message});
  }
});

// Customer: Get My Orders
router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().populate('products.productId', 'name image price').sort({ orderDate: -1 });
    res.json(orders);
  } catch(err) {
    res.status(500).json({message: err.message});
  }
});

// Customer: Get Specific Order Details
router.get("/order/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('products.productId', 'name image price');
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch(err) {
    res.status(500).json({message: err.message});
  }
});

module.exports = router;

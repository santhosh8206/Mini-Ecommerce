const express = require('express');
const { getProducts, getSingleProduct, getProductsByCategory, createProduct, updateProduct, deleteProduct, getAnalytics } = require('../controllers/productController');
const router = express.Router();

router.route('/products').get(getProducts);
router.route('/products/category/:category').get(getProductsByCategory);
router.route('/product/:id').get(getSingleProduct);

// Admin Routes
router.route('/admin/analytics').get(getAnalytics);
router.route('/admin/product/new').post(createProduct);
router.route('/admin/product/:id').put(updateProduct).delete(deleteProduct);

module.exports = router;

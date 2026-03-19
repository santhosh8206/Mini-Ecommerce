const express = require('express');
const { getAllCategories, getCategoryByName } = require('../controllers/categoryController');
const router = express.Router();

router.route('/categories').get(getAllCategories);
router.route('/categories/:name').get(getCategoryByName);

module.exports = router;

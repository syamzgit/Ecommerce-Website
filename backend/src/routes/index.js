const express = require('express');
const router = express.Router();
const controllers = require('../controllers');

// Product routes
router.get('/products', controllers.getProducts);
router.get('/products/:id', controllers.getProductById);

// User routes
router.post('/users', controllers.createUser);

// Order routes
router.post('/orders', controllers.createOrder);

module.exports = router;
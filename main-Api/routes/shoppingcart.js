const express = require('express');
const router = express.Router();
const {checkout} = require('../middleware/checkout');
const { addToCart, removeFromCart } = require('../controllers/cartController');

// Add to shopping cart
router.post('/shopping-cart/add', checkout, addToCart);

// Delete from shopping cart
router.delete('/shopping-cart/delete', checkout, removeFromCart);

module.exports = router;


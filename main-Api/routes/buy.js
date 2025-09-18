const express = require('express');
const router = express.Router();
const {checkout} = require('../middleware/checkout');
const { buyWithoutDiscount, buyWithDiscount } = require('../controllers/buyController');

// Buy without discount
router.post('/without-discount', checkout, buyWithoutDiscount);

// Buy with discount
router.post('/discount', checkout, buyWithDiscount);

module.exports = router
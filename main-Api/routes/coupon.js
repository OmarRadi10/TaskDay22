const express = require('express');
const router = express.Router();
const { getCoupon, applyDiscount } = require('../controllers/couponController');

// Get coupon endpoint
router.get('/get-coupon', getCoupon);

// Discount endpoint
router.post('/discount', applyDiscount);

module.exports = router;
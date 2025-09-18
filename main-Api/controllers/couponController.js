const { Coupon } = require('../models/Coupon');

// Get coupon endpoint
const getCoupon = async (req, res) => {
    try {
        // Get username and password from headers
        const username = req.headers.username;
        const password = req.headers.password;
        
        // Find an unused coupon
        const coupon = await Coupon.findOne({ isUsed: false });
        
        if (!coupon) {
            return res.status(404).json({ message: 'No available coupons' });
        }
        
        res.status(200).json({ code: coupon.code });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Discount endpoint
const applyDiscount = async (req, res) => {
    try {
        const { code } = req.body;
        
        // Find the coupon
        const coupon = await Coupon.findOne({ code });
        
        if (!coupon) {
            return res.status(404).json({ message: 'Invalid coupon code' });
        }
        
        if (coupon.isUsed) {
            return res.status(400).json({ message: 'Coupon already used' });
        }
        
        // Mark coupon as used
        coupon.isUsed = true;
        await coupon.save();
        
        res.status(200).json({ message: 'Discount applied successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getCoupon,
    applyDiscount
};
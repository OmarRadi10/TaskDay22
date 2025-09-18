const { Cart } = require('../models/cart');
const { Coupon } = require('../models/Coupon');

// Buy without discount
const buyWithoutDiscount = async (req, res) => {
    try {
        const { username } = req.body;
        const cart = await Cart.findOne({ username });
        
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }


        let total = 0;
        cart.products.forEach(product => {
            total += product.price || 0;
        });

        return res.status(200).json({ total: `$${total}` });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// Buy with discount
const buyWithDiscount = async (req, res) => {
    try {
        const { discount_coupen, username } = req.body;
        
        // Validate coupon
        const coupon = await Coupon.findOne({ code: discount_coupen });
        if (!coupon) {
            return res.status(404).json({ message: 'Invalid coupon code' });
        }
        
        if (coupon.isUsed) {
            return res.status(400).json({ message: 'Coupon already used' });
        }
        

        const cart = await Cart.findOne({ username });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

  
        let total_before_discount = 0;
        cart.products.forEach(product => {
            total_before_discount += product.price || 0;
        });

        const total_after_discount = total_before_discount - 100; 

        // Mark coupon as used
        coupon.isUsed = true;
        await coupon.save();
        
        return res.status(200).json({
            total_before_discount: `$${total_before_discount}`,
            total_after_discount: `$${total_after_discount}`
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    buyWithoutDiscount,
    buyWithDiscount
};

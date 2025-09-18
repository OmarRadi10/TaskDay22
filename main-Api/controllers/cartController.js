const {Cart} = require('../models/cart');

// Add to shopping cart
const addToCart = async (req, res) => {
    try {
        const {ProductName, username} = req.body;
        
        let cart = await Cart.findOne({username});
        if (!cart) {
            cart = new Cart({username, products: []});
        }
        
        cart.products.push({ProductName});
        await cart.save();
        
        return res.json(cart);
    } catch (error) {
        console.error(error);
        return res.json({ message: 'Server error' });
    }
};

// Delete from shopping cart
const removeFromCart = async (req, res) => {
    try {
        const {ProductName, username} = req.body;
        
        let cart = await Cart.findOne({username});
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }
       
        const { products } = cart;
        cart.products = products.filter(product => product.ProductName !== ProductName);

        await cart.save();
        
        return res.status(200).json('Product removed from cart');
    } catch (error) {
        console.error(error);
        return res.json('Server error');
    }
};

module.exports = {
    addToCart,
    removeFromCart
};
const { Product } = require('../models/Product');

// Get all products
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        console.error(error);
        res.json({ message: 'Server error' });
    }
};

//*******************************************************************************************
// Get product by ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findOne(req.params.product );
        if (!product) {
            return res.status(404).json('Product not found');
        }
        res.json(product);
    } catch (error) {
        console.error(error);
        res.json('Server error');
    }
};

//*******************************************************************************************
// Add product
const addProduct = async (req, res) => {
    try {
        const { ProductName, title, description, price } = req.body;
        
        const newProduct = new Product({
            ProductName,
            title,
            description,
            price
        });
        
        await newProduct.save();
        res.status(201).json({ message: 'Product added successfully', product: newProduct });
    } catch (error) {
        console.error(error);
        res.json('Server error');
    }
};

//*******************************************************************************************
// Delete product
const deleteProduct = async (req, res) => {
    try {
        const { ProductName } = req.body;
        
        const product = await Product.findOneAndDelete({ ProductName });
        if (!product) {
            return res.status(404).json('Product not found');
        }
        
        res.json('Product deleted successfully');
    } catch (error) {
        console.error(error);
        res.status(500).json('Server error');
    }
};

//*******************************************************************************************
// Update product
const updateProduct = async (req, res) => {
    try {
        const { ProductName, title, description, price } = req.body;
        
        const product = await Product.findOne({ ProductName });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        
        if (title) {
            product.title = title;
        }
        if (description) {
            product.description = description;
        }
        if (price) {
            product.price = price;
        }
        
        await product.save();
        res.json('Product updated successfully');
    } catch (error) {
        console.error(error);
        res.status(500).json('Server error');
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    addProduct,
    deleteProduct,
    updateProduct
};
const express = require('express');
const router = express.Router();
const { getAllProducts, getProductById, addProduct, deleteProduct, updateProduct } = require('../controllers/productController');

// Get all products
router.get('/all-product', getAllProducts);

// Get product by ID
router.get('/:product', getProductById);

// Add product
router.post('/add-product', addProduct);

// Delete product
router.delete('/delete/:productName', deleteProduct);

// Update product
router.put('/change-data', updateProduct);

module.exports = router;
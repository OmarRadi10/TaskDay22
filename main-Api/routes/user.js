const express = require('express');
const router = express.Router();
const { changePassword, deleteUser, getAllUsers } = require('../controllers/userController');

// Change password route
router.put('/change-password', changePassword);

// Delete user route
router.delete('/delete-user', deleteUser);

// Get all users
router.post('/all-users', getAllUsers);

module.exports = router;
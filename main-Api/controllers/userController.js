const { User } = require('../models/User');

// Change password route
const changePassword = async (req, res) => {
    try {
        const { username, password, confirm_password } = req.body;
        
        if (password !== confirm_password) {
            return res.status(400).json({ message: 'Passwords do not match' });
        }
        
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        user.password = password;
        await user.save();
        
        return res.status(200).json({ message: 'Password changed successfully' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// Delete user route
const deleteUser = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const user = await User.findOne({ username, password });
        if (!user) {
            return res.status(404).json('User not found or invalid credentials');
        }
        
        await User.findOneAndDelete({ username });
        
        return res.status(200).json('User deleted successfully');
    } catch (error) {
        console.error(error);
        return res.status(500).json('Server error');
    }
};

// Get all users 
const getAllUsers = async (req, res) => {
    try {
        const { username, password } = req.body;
        
 
        const user = await User.findOne({ username, password });
        if (!user) {
            return res.status(401).json({ message: 'Authentication failed' });
        }
        
        const users = await User.find({}, { password: 0 }); 
        
        return res.status(200).json(users);
    } catch (error) {
        console.error(error);
        return res.status(500).json('Server error');
    }
};

module.exports = {
    changePassword,
    deleteUser,
    getAllUsers
};
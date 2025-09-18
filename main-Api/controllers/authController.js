const { User } = require('../models/User');
const { Auth } = require('../models/Auth');

// Login
const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const user = await User.findOne({ username, password });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        
        return res.status(200).json({ message: 'Login successful', user });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// Register
const register = async (req, res) => {
    try {
        const { firstname, lastname, email, phone, username, password } = req.body;
        
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: 'Username already exists' });
        }
        
        // Create new user
        const newUser = new User({
            firstname,
            lastname,
            email,
            phone,
            username,
            password
        });
        
        await newUser.save();
        
        // Also add to Auth collection for compatibility
        const newAuth = new Auth({
            username,
            password,
            number: phone
        });
        
        await newAuth.save();
        
        return res.status(201).json({ message: 'User registered successfully'});
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    login,
    register
};
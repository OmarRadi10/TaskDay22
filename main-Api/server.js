const express = require('express');
const cors = require('cors');
const {connectDB} = require('./config/connDB');

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

//*******************************************************************************************
// Routes
app.use('/auth', require('./routes/auth'));
app.use('/user', require('./routes/user'));
app.use('/products', require('./routes/products'));
app.use('/', require('./routes/shoppingcart'));
app.use('/buy', require('./routes/buy'));
app.use('/coupon', require('./routes/coupon'));

//*******************************************************************************************
// Get coupon endpoint
app.get('/get-coupen', async (req, res) => {
    try {
        const username = req.headers.username;
        const password = req.headers.password;
        
        const response = await fetch('http://localhost:8000/get-coupen', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                username,
                password
            },
            body: JSON.stringify({})
        });
        
        if (!response.ok) {
            return res.status(response.status).json(await response.json());
        }
        
        const data = await response.json();
        res.status(200).json(data);
    } catch (error) {
        console.error('Error connecting to Coupen-Api:');
        res.status(500).json('Error connecting to coupon service' );
    }
});


//*******************************************************************************************
// Discount endpoint
app.post('/discount', async (req, res) => {
    try {
        const { code } = req.body;
        
        const response = await fetch('http://localhost:8000/discount', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ code })
        });
        
        if (!response.ok) {
            return res.status(response.status).json(await response.json());
        }
        
        const data = await response.json();
        res.status(200).json(data);
    } catch (error) {
        console.error('Error connecting to Coupen-Api:');
        res.status(500).json('Error connecting to coupon service' );
    }
});


//*******************************************************************************************
app.listen(3000, () => {
    console.log('Main-Api server is running on port 3000');
    console.log('Connected to Coupen-Api-main server at port 8000');
});
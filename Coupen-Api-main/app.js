const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const {Coupen} = require('./models/coupen');
const {Auth} = require('./models/auth');
const {connectDB} = require('./config/connDB');

connectDB();
const app = express();

app.use(cors());
app.use(express.json());

// Generate 20 coupons
app.post('/create-coupons', async (req, res) => {
    try {
        const coupons = [];
        
        // Generate 20 random coupon codes
        for (let i = 0; i < 20; i++) {
            const code = Math.random().toString(36).substring(2, 10).toUpperCase(); //From chatGPT
            coupons.push({ code });
        }
        
        // Insert all coupons
        await Coupen.insertMany(coupons);   //insertMany to add one time group of documents (coupons)
        
        res.status(201).json({ message: '20 coupons created successfully', coupons });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});


app.post('/get-coupen', async (req, res) => {
  const {username, password} = req.headers;
  const auth = await Auth.findOne({username});
  if(!auth) {
        return res.status(401).send('Unauthorized..........');
    }
  if(auth.password !== password) {
        return res.status(401).send('Unauthorized..........');
    }
   if (auth.number === 0) {
        return res.status(401).send('Unauthorized..........');
    }
    const number = auth.number
    await Auth.findOneAndUpdate({username}, {number: number-1});
    const Allcoupen = await Coupen.find();
    const coupen = Allcoupen[0];
    res.send({"Discount code ": coupen.code});
});

app.post('/discount', async (req, res) => {
    const {code} = req.body;
    const coupen = await Coupen.findOne({code});
    if(!coupen) {
        return res.status(400).send('Invalid code');
    }
    await Coupen.deleteOne({
        code
    });
    res.send('Discount applied');
})


mongoose.connection.once('open', () => {
  console.log('Database connected......');
  app.listen(8000, () => {              //port 8000
    console.log('Server started......');
  });
})


mongoose.mongoose.connection.on('error', (error) => {
  console.error(error);
});

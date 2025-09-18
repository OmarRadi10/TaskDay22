const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        unique: true
    },
    isUsed: {
        type: Boolean,
        default: false
    }
    // status: {
    //     type: String,
    //     enum: ['unused', 'used', 'expired'],
    //     default: 'unused'
    // }
});

const Coupon = mongoose.model('Coupon', couponSchema);
module.exports = { Coupon };
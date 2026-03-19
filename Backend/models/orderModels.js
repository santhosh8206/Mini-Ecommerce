const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customerName: String,
    shippingAddress: String,
    products: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product'
            },
            quantity: Number
        }
    ],
    totalAmount: Number,
    paymentMethod: String,
    paymentStatus: String,
    status: {
        type: String,
        default: "Pending"
    },
    orderDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Order", orderSchema);
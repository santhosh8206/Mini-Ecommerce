const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    id: { type: Number, unique: true },
    name: String,
    price: Number,
    description: String,
    image: String,
    images: [String],
    category: String,
    subcategory: String,
    brand: String,
    stock: Number,
    rating: Number,
    seller: String,
    discount: Number
}, { timestamps: true });

const productModel = mongoose.model('Product', productSchema);

// Advanced Sorting Compound Indices
productSchema.index({ category: 1, subcategory: 1, brand: 1 });

module.exports = productModel;
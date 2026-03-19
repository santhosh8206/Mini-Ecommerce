const mongoose = require('mongoose');

const brandSchema = new mongoose.Schema({
    name: { type: String, required: true },
}, { _id: false });

const subcategorySchema = new mongoose.Schema({
    id: { type: Number, required: true },
    name: { type: String, required: true },
    brands: [brandSchema],
}, { _id: false });

const categorySchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    icon: { type: String, default: '🛍️' },
    subcategories: [subcategorySchema],
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);

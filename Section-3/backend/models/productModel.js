const { Schema, model } = require('../connection');

const productSchema = new Schema({
    name: String,
    description: String,
    price: { type: Number, required: true },
    category: String,
    stock: { type: Number, default: 0 },
    addedAt: { type: Date, default: Date.now }
});

module.exports = model('Products', productSchema);
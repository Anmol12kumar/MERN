const { Schema, model } = require('../connection');

const productSchema = new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    stock: { type: Boolean, required: true },
    addedAt: { type: Date, default: Date.now }
});

module.exports = model('Products', productSchema);
// Exporting the product model for use in other parts of the application
const mongoose = require('mongoose');

const ALLOWED_UNITS = ['piece', 'kg', 'g', 'liter', 'ml', 'pack', 'dozen'];

const ItemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    unit: {
        type: String,
        required: true,
        enum: ALLOWED_UNITS,
        default: 'piece',
    },
    expiresAt: { type: Date, required: false },
    location: {
        type: String,
        required: true,
        enum: ['groceryList', 'fridge'],
        default: 'groceryList',
    }
});

const Item = mongoose.models.Item || mongoose.model('Item', ItemSchema);

module.exports = { Item, ALLOWED_UNITS };

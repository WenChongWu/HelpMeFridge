//Item.js
const mongoose = require('mongoose');

const ALLOWED_UNITS = ['piece', 'g', 'ml'];

const ItemSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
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

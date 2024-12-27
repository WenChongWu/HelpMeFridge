const express = require('express');
const connectDB = require('./config/database');

const app = express();

// Middleware
app.use(express.json())

// Routen

// Fehlerbehandlung

// MongoDB verbinden

connectDB().then(r => {
    console.log('MongoDB connected successfully!');
}).catch(e => {
    console.error('MongoDB connection failed:', e.message);
    process.exit(1);
});

module.exports = app;

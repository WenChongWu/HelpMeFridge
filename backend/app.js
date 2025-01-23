//app.js
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json()); // Parse JSON bodies

// Enable CORS
app.use(cors());

// Routes
const userRoutes = require('./routes/userRoutes');
app.use('/api', userRoutes);

const itemRoutes = require('./routes/itemRoutes');
app.use('/api', itemRoutes);

const recipeRoutes = require('./routes/recipeRoutes');
app.use('/api', recipeRoutes);

// Connect to MongoDB
connectDB();

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

module.exports = app;

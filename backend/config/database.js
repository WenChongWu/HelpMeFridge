const mongoose = require('mongoose');

const connectDB = async () => {

    const defaultURI = 'mongodb://127.0.0.1:27017/';
    try {
        const mongoURI = process.env.MONGO_URI || defaultURI;

        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            useCreateIndex: true,
        });
        console.log(`MongoDB connected successfully to ${mongoURI}`);
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;

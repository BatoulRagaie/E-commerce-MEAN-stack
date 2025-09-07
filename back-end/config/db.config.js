const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log("Database is connected");
    } catch (err) {
        console.log(`Failed Connection to Database ${err.message}`);
        process.exit(1);
    }
}

module.exports = connectDB;
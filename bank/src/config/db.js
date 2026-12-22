const mongoose = require("mongoose")
async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Bank databse connected successfully");
    }
    catch(error) {
        console.error("Database connection failed");
        process.exit(1);
    }
}

module.exports = connectDB;
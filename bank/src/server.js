require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const app = express();
app.use(express.json());
app.get("/",(req,res) => {
    res.json({
        message: "Bank Api is running",
        status: "OK"
    });
});
const PORT = process.env.PORT || 5001;
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Bank api running on port",PORT);
    
    });
});

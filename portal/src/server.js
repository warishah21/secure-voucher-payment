require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static("public"));

app.get("/api/health", (req, res) => {
    res.json({
        message: "Student Fee Portal API is running",
        status: "OK"
    });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Portal running on port ${PORT}`);
    });
});
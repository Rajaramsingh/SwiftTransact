const express = require("express");

const cors = require("cors");

const rootRouter = require("./routes/index");
const connectDB = require("./connection/db");

require('dotenv').config();

const app = express();

app.use(cors());

app.use(express.json())

connectDB();


// const db = require("./connection/db")

app.use("/api/v1", rootRouter)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`);
});

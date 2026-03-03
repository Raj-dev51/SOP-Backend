require("dotenv").config();

const express = require("express");

const cors = require("cors");

const connectDB = require("./Server/config/db");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use("/api/documents", require("./Server/routes/documentRoutes"));

app.use("/api/query", require("./Server/routes/qureyRoutes"));

app.listen(process.env.PORT, () => {

  console.log("Server running on port", process.env.PORT);

});
const express = require("express");
const app = express();
const connectDB = require("./db");
const users = require("./routes/users");
const dotenv = require("dotenv");

dotenv.config();

const PORT = process.env.PORT;

app.use(express.json());

connectDB();

app.use("/api",users);


app.get("/", (req, res) => {
  console.log("I am inside home page route handler");
  res.send("Hello Aryan");
});

app.listen(PORT, () => {
  console.log("Server is up");
});

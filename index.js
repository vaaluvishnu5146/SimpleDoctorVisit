const express = require("express");
require("dotenv").config();
const connectDB = require("./dbconfig");
const app = express();
const port = 3000;

// Connect to MongoDB
connectDB();

// Middleware to parse JSON requests
app.use(express.json());

// Import Authentication routes
const AuthenticationRouter = require("./controllers/AuthenticationController");
const AppointmentRouter = require("./controllers/AppointmentController");
const checkTokenValidity = require("./middleware/tokenchecker");

app.use("/api/auth", AuthenticationRouter);
app.use("/api/appointment", checkTokenValidity, AppointmentRouter);

// Sample route
app.get("/", (req, res) => {
  console.log("Root route accessed", process.env);
  res.send("Welcome to the Doctor Visit Application!");
});

app.listen(port, () => {
  console.log(`Doctor Visit app listening at http://localhost:${port}`);
});

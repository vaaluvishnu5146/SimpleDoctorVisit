const express = require("express");
require("dotenv").config();
const connectDB = require("./dbconfig");
const app = express();
const port = 3000;

// Connect to MongoDB
connectDB();

// set the view engine to ejs
app.set("view engine", "ejs");

// Middleware to parse JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import Authentication routes
const AuthenticationRouter = require("./controllers/AuthenticationController");
const AppointmentRouter = require("./controllers/AppointmentController");
const WebAppointmentRouter = require("./controllers/WebAppointmentController");

const checkTokenValidity = require("./middleware/tokenchecker");
const checkWebTokenValidity = require("./middleware/webmiddlewares");
const { getAllAppointments } = require("./service/AppointmentService");
const AppointmentSchema = require("./schema/AppointmentSchema");

app.use("/api/auth", AuthenticationRouter);
app.use("/api/appointment", checkTokenValidity, AppointmentRouter);

app.use("/web/appointment", WebAppointmentRouter);

// Sample route
app.get("/", (req, res) => {
  res.render("pages/index");
});

app.get("/auth/login", (req, res) => {
  res.render("pages/login");
});

app.get("/auth/createAccount", (req, res) => {
  res.render("pages/signup");
});

app.get(
  "/create",
  checkWebTokenValidity.checkAndDecodeToken,
  checkWebTokenValidity.checkAppointmentReadAllAccess,
  (req, res) => {
    res.render("pages/create");
  }
);

// Return all appointments - web page
app.get(
  "/appointments",
  checkWebTokenValidity.checkAndDecodeToken,
  checkWebTokenValidity.checkAppointmentReadAllAccess,
  async (req, res) => {
    res.render("pages/appointments", {
      title: "Doctor Visit App | Appointments",
      appointments: await AppointmentSchema.find().populate(
        "patientId",
        "username"
      ),
    });
  }
);

app.get("/noaccess", (req, res) => {
  res.render("pages/noaccess");
});

app.get(
  "/myappointments",
  checkWebTokenValidity.checkAndDecodeToken,
  (req, res) => {
    res.render("pages/myappointments");
  }
);

app.listen(port, () => {
  console.log(`Doctor Visit app listening at http://localhost:${port}`);
});

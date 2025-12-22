const { register, login, signin } = require("../service/AuthenticationService");

// Create a Controller for Authentication
const AuthenticationRouter = require("express").Router();

// User Registration
AuthenticationRouter.post("/register", register);

// Signup
AuthenticationRouter.post("/signup", register);

// User Login for app
AuthenticationRouter.post("/signin", signin);

// User Login for web
AuthenticationRouter.post("/login", login);

module.exports = AuthenticationRouter;

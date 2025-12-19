const { register, login } = require("../service/AuthenticationService");

// Create a Controller for Authentication
const AuthenticationRouter = require("express").Router();

// User Registration
AuthenticationRouter.post("/register", register);

// User Login
AuthenticationRouter.post("/login", login);

module.exports = AuthenticationRouter;

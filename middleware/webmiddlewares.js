// import necessary modules
const jwt = require("jsonwebtoken");
const permission = require("../permissionConfig");

function checkAndDecodeToken(req, res, next) {
  const token = req.headers["cookie"]?.split("=")[1];
  if (!token) {
    return res.redirect("/noaccess");
  } else {
    req.token = token;
    next();
  }
}

// Middleware to check token validity
function checkAppointmentReadAllAccess(req, res, next) {
  // Verify token (assuming JWT)
  jwt.verify(req.token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.redirect("/noaccess");
    }
    // Check if the role in the token is part of a listed set of roles
    const allowedRoles = permission.appointment.readAll;
    if (!allowedRoles.includes(decoded.role)) {
      return res.redirect("/noaccess");
    }
    // If everything is fine, proceed to the next middleware/route handler
    next();
  });
}

// Middleware to check token validity
function checkAppointmentCreateAccess(req, res, next) {
  // Verify token (assuming JWT)
  jwt.verify(req.token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.redirect("/noaccess");
    }
    // Check if the role in the token is part of a listed set of roles
    const allowedRoles = permission.appointment.create;
    if (!allowedRoles.includes(decoded.role)) {
      return res.redirect("/noaccess");
    }
    // If everything is fine, proceed to the next middleware/route handler
    next();
  });
}

module.exports = {
  checkAndDecodeToken,
  checkAppointmentReadAllAccess,
  checkAppointmentCreateAccess,
};

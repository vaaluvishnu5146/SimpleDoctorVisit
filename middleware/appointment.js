// Create middleware to check whether user is authorized to perform appointment operations
const jwt = require("jsonwebtoken");
const permissionConfig = require("../permissionConfig");

const checkAppointmentPermission = (action) => {
  return (req, res, next) => {
    try {
      const token = req.headers.authorization;
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const userRole = decoded.role;
      const allowedRoles = permissionConfig.appointment[action];
      if (allowedRoles.includes(userRole)) {
        next();
      } else {
        return res.status(403).json({ message: "Forbidden: Access is denied" });
      }
    } catch (error) {
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
  };
};

module.exports = checkAppointmentPermission;

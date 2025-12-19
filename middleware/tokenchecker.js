// import necessary modules
const jwt = require("jsonwebtoken");

// Middleware to check token validity
function checkTokenValidity(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Verify token (assuming JWT)
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Invalid token" });
    }
    // req.userId = decoded.id;
    next();
  });
}

module.exports = checkTokenValidity;

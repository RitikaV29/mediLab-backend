import jwt from "jsonwebtoken";

// Middleware function
export const verifyToken = (req, res, next) => {
  // Get token from header
  console.log("Middleware: Verifying token...");
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // "Bearer <token>"
console.log("Headers:", req.headers);
console.log("Auth Header:", authHeader);

  if (!token) {
    return res.status(401).json({ message: "Access Denied. No token provided." });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
     console.log("Token verified! User:", decoded);
    req.user = decoded; // token ke andar ka data (id, email, etc.)
    next(); // move to next route
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token." });
  }
};

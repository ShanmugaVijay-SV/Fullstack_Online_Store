module.exports = (req, res, next) => {
  // Check if authMiddleware ran first
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // Only admin can proceed
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }

  next(); // Admin confirmed, allow request
};

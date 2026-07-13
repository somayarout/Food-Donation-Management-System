import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import User from "../Models/userSchema.js";
dotenv.config();
export const verifyJWT = async (req, res, next) => {
  try {
    const userToken = req.cookies?.token || req.headers?.authorization?.replace("Bearer ", "");
    if (!userToken)
      return res.status(401).json("Unauthorized Access - No Token Provided");
    const decoded = jwt.verify(userToken, process.env.JWT_SECRET);
    if (!decoded)
      return res.status(401).json("Unauthorized Access - Invalid Token");
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) return res.status(404).json("User not found");
    req.user = user;
    next();
  } catch (error) {
    return res.status(500).json(error.message);
  }
};

export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ error: `Access denied: requires ${roles.join(", ")} role` });
    }
    next();
  };
};
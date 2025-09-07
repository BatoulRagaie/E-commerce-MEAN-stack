const User = require("../models/user.model");
const jwt = require('jsonwebtoken');

exports.authenticate = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer'))
        return res.status(401).json({ message: "No token provided" });
    const token = authHeader.split(' ')[1];
    try {
        const decode = jwt.verify(token, process.env.JWT_KEY);
        const user = await User.findById(decode.id).select('-password');
        req.user = user;
        next();
    } catch (err) {
        res.status(403).json({ message: 'Token is invalid or expired' })
    }
}


exports.optionalAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer")) {
    req.user = null;
    return next();
  }


  const token = authHeader.split(" ")[1];
  try {
    const decode = jwt.verify(token, process.env.JWT_KEY);
    const user = await User.findById(decode.id).select("-password");
    req.user = user;
  } catch (err) {
    req.user = null; 
  }
  next();
};

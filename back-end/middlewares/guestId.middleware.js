const { v4: uuidv4 } = require("uuid");

const guestIdMiddleware = (req, res, next) => {
  if (!req.user && !req.cookies.guestId) {
    const guestId = uuidv4();
    res.cookie("guestId", guestId, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 
    });
  }
  
  next();
};

module.exports = guestIdMiddleware;

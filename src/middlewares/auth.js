const jwt = require("jsonwebtoken");
const config = require("config");
const mongoose = require("mongoose");
const User = require("../models/user");

/**
 * اتصال کاربر از روی JWT (برای همه route ها)
 */
async function attachUser(req, res, next) {
  const token =
    req.cookies?.token || req.header("x-auth-token");

  if (!token) {
    req.user = null;
    res.locals.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, config.get("jwt_key"));

    // 🔴 جلوگیری از Cast Error
    if (!mongoose.Types.ObjectId.isValid(decoded._id)) {
      throw new Error("Invalid user id");
    }

    const user = await User.findById(decoded._id).select("-password");

    if (!user) {
      req.user = null;
      res.locals.user = null;
      return next();
    }


    req.user = user || null;
    res.locals.user = user || null;
  } catch (err) {
    req.user = null;
    res.locals.user = null;
  }

  next();
}

/**
 * فقط کاربران لاگین‌شده
 */
function isLoggined(req, res, next) {
  if (!req.user) {
    if (req.accepts("html")) {
      return res.redirect("/auth/login");
    }
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

/**
 * فقط ادمین
 */
function isAdmin(req, res, next) {
  if (!req.user || !req.user.isadmin) {
    return res.status(403).send("Access denied");
  }
  next();
}


function searchValue(req, res, next){
  res.locals.q = req.query.q || "";
  next();
}

module.exports = {
  attachUser,
  isLoggined,
  isAdmin,
  searchValue
};

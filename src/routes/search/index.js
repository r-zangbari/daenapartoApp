
const express = require("express");
const router = express.Router();
const controller = require("./controller");
const { searchLimiter } = require("../../middlewares/rateLimit");


router.get("/", searchLimiter, controller.search);
router.get("/suggest", controller.suggest);




module.exports = router;

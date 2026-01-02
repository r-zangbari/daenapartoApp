//profile.js


const express = require("express");
const router = express.Router();

const { upload, processAvatar } = require("../middlewares/upload");
const { isLoggined } = require("../middlewares/auth");
const User = require("../models/user");

router.post(
  "/avatar",
  isLoggined,
  upload,
  processAvatar,
  async (req, res) => {
    req.user.avatar = req.avatarPath;
    req.user.avatarPublicId = req.avatarPublicId;
    await req.user.save();

    res.json({
      success: true,
      avatar: req.user.avatar
    });
  }
);

module.exports = router;

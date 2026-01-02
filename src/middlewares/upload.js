
//upload.js


const multer = require("multer");
const path = require("path");
// const fs = require("fs");
const fs = require("fs-extra");
const sharp = require("sharp");
const cloudinary = require("../../config/cloudinary");
const uploadPath = path.join(
  __dirname,
  "..",
  "..",
  "src",
  "public",
  "uploads",
  "profile"
);

// ساخت پوشه
fs.ensureDirSync(uploadPath);

// ذخیره موقت در حافظه
const upload = multer({
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    if (!file.mimetype.startsWith("image/")) {
      cb(new Error("فقط عکس مجاز است"));
    }
    cb(null, true);
  }
}).single("avatar");

// پردازش تصویر
async function processAvatar(req, res, next) {
  if (!req.file) return next();

  const filename = `avatar-${Date.now()}.jpg`;
  const filepath = path.join(uploadPath, filename);

  // crop + resize با sharp
  const buffer = await sharp(req.file.buffer)
    .resize(300, 300)
    .jpeg({ quality: 90 })
    .toBuffer();

  // حذف عکس قبلی از Cloud
  if (req.user.avatarPublicId) {
    await cloudinary.uploader.destroy(req.user.avatarPublicId);
  }

   // آپلود به Cloud
  const result = await cloudinary.uploader.upload(
    `data:image/jpeg;base64,${buffer.toString("base64")}`,
    {
      folder: "avatars",
      resource_type: "image"
    }
  );

   // ذخیره خروجی
  req.avatarPath = result.secure_url;
  req.avatarPublicId = result.public_id;

  
  next();
}

module.exports = { upload, processAvatar };
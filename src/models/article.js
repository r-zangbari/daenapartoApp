const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  excerpt: {
    type: String,
    default: ""
  },
  tags: [String]

}, { timestamps: true });

// حذف ایندکس قدیمی (اگر وجود داشته باشه) — فقط یک بار اجرا می‌شه
articleSchema.on('index', (err) => {
  if (err) console.error("Index build error:", err);
});

// ساخت ایندکس متن جدید — دقیقاً مطابق نیاز شما
articleSchema.index(
  {
    title: "text",
    content: "text",
    excerpt: "text",
    tags: "text"
  },
  {
    weights: {
      title: 10,    // مهم‌ترین
      content: 5,   // متوسط
      excerpt: 3, // کم اهمیت‌تر ولی مفید
      tags: 5    
    },
    name: "article_text_index",
    default_language: "none",  // بهترین گزینه برای فارسی
    background: true           // بدون قفل کردن دیتابیس
  }
);

module.exports = mongoose.model("Article", articleSchema);
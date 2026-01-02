const Article = require("../../models/article");
const client = require("../../../utils/redis");

module.exports = new class SearchController {

  // 🔍 جستجوی اصلی
  async search(req, res) {
    try {
      let query = req.query.q?.trim() || "";

      // اگر کوئری خالی باشه، صفحه خالی با پیام نشون بده
      if (!query) {
        return res.render("search", {
          articles: [],
          query: "",
          error: "لطفاً عبارت جستجو را وارد کنید"
        });
      }

      const cacheKey = `search:${query.toLowerCase()}`;

      // 1️⃣ چک کردن کش Redis
      let cached = null;
      if (client.isOpen) {
        cached = await client.get(cacheKey);
      }

      if (cached) {
        return res.render("search", {
          articles: JSON.parse(cached),
          query,
          fromCache: true
        });
      }

      // 2️⃣ جستجو در MongoDB با Text Search
      // نکته مهم: حتماً text index روی فیلدهای مورد نظر ساخته باش!
      let articles = await Article.find(
        { $text: { $search: query } },
        { score: { $meta: "textScore" } }
      )
        .sort({ score: { $meta: "textScore" } })
        .select("title slug excerpt createdAt") // می‌تونی فیلدهای دیگه هم اضافه کنی
        .limit(20)
        .lean();

      // اگر نتیجه‌ای پیدا نشد، جستجوی ساده‌تر با regex امتحان کن (فال‌بک)
      if (articles.length === 0) {
        articles = await Article.find({
          title: { $regex: query, $options: "i" }
        })
          .select("title slug excerpt createdAt")
          .limit(20)
          .lean();
      }

      // 3️⃣ ذخیره در کش Redis برای ۱۰ دقیقه
      if (client.isOpen) {
        await client.setEx(cacheKey, 600, JSON.stringify(articles));
      }

      res.render("search", {
        articles,
        query,
        fromCache: false
      });

    } catch (err) {
      console.error("Search Error:", err);
      res.status(500).render("search", {
        articles: [],
        query: req.query.q || "",
        error: "خطایی در جستجو رخ داد. دوباره امتحان کنید."
      });
    }
  }

  // ⚡ پیشنهاد خودکار (Autocomplete)
  // ⚡ Autocomplete / Live Search
  async suggest(req, res) {
    try {
      const q = req.query.query?.trim();

      if (!q || q.length < 2) {
        return res.json({ results: [] });
      }

      const cacheKey = `suggest:${q.toLowerCase()}`;

      // 1️⃣ Redis cache (TTL کوتاه)
      if (client.isOpen) {
        const cached = await client.get(cacheKey);
        if (cached) {
          return res.json({ results: JSON.parse(cached), fromCache: true });
        }
      }

      // 2️⃣ Text Search (سریع + دقیق)
      const results = await Article.find(
        { $text: { $search: q } },
        { score: { $meta: "textScore" } }
      )
        .sort({ score: { $meta: "textScore" } })
        .select("title slug excerpt")
        .limit(8)
        .lean();

      // 3️⃣ ذخیره در Redis (۲ دقیقه)
      if (client.isOpen) {
        await client.setEx(cacheKey, 120, JSON.stringify(results));
      }

      res.json({ results });

    } catch (err) {
      console.error("Suggest Error:", err);
      res.status(500).json({ results: [] });
    }
  }

};
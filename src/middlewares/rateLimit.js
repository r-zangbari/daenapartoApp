const rateLimit = require("express-rate-limit");

exports.emailLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 دقیقه
    max: 5, // حداکثر 5 درخواست
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        return res.render("forgot", {
            error: "تعداد درخواست بیش از حد مجاز است، بعداً تلاش کنید",
            message: null
        });
    }
});


exports.searchLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 دقیقه
  max: 30
});
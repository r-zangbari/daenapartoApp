module.exports = function normalizePersian(text = "") {
  return text
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .replace(/[^\w\s\u0600-\u06FF]/g, "")
    .trim();
};

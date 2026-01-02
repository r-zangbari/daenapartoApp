const router = require("express").Router();
const Article = require("../../models/article");

router.get("/:slug", async (req, res) => {
  const article = await Article.findOne({ slug: req.params.slug });

  if (!article) {
    return res.status(404).render("404");
  }

  res.render("articles/show", { article });
});

module.exports = router;

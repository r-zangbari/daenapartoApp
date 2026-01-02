const express = require("express");
const router = express.Router();
const controller = require("./controller");

router.get("/", controller.dashboard);

// Articles
router.get("/articles", controller.articlesList);
router.get("/articles/create", controller.createArticleForm);
router.post("/articles/create", controller.createArticle);

router.get("/articles/:id/edit", controller.editForm);
router.post("/articles/:id/edit", controller.update);

router.post("/articles/:id/delete", controller.remove);



// Users
router.get("/users", controller.usersList);

module.exports = router;

const controller = require('../controller') 
const _ = require('lodash');
const bcrypt = require('bcryptjs');
const config = require('config');
const jwt = require('jsonwebtoken');
const Article = require('../../models/article');
const User = require('../../models/user');
const slugify = require("slugify");

module.exports = new (class extends controller {
    async dashboard(req, res) {
    const articlesCount = await Article.countDocuments();
    const usersCount = await User.countDocuments();

    res.render("admin/dashboard", {
      articlesCount,
      usersCount
    });
  }

  //لیست مقالات
  async articlesList(req, res) {
    const articles = await Article.find()
      .sort({ createdAt: -1 })
      .lean();

    res.render("admin/articles/list", { articles });
  }
  // ایجاد فرم
  async createArticleForm(req, res) {
    res.render("admin/articles/create");
  }
  // ایجاد مقاله
  async createArticle(req, res) {
    const { title,excerpt, content, tags} = req.body;

    const article = new Article({
      title,
      slug:slugify(title, {
        lower: true,
        strict: true,   // حذف کاراکترهای عجیب
        locale: "fa"    // پشتیبانی فارسی
      }),
      excerpt,
      content,
      tags:tags?.split(",").map(t => t.trim())
    });

    await article.save();
    res.redirect("/admin/articles");
  }

  async usersList(req, res) {
    const users = await User.find()
      .select("email isadmin isVerified")
      .lean();

    res.render("admin/users/list", { users });
  }

  //ویرایش فرم
   async editForm(req, res){
    const article = await Article.findById(req.params.id);
    res.render("admin/articles/edit", { article });
   }


   //بروزرسانی
   async update(req, res) {
    const { title, content, excerpt, tags } = req.body;

    await Article.findByIdAndUpdate(req.params.id, {
      title,
      slug: slugify(title, { lower: true, strict: true }),
      excerpt,
      content,
      tags: tags?.split(",").map(t => t.trim())
    });

    res.redirect("/admin/articles");
  }

  //حذف مقاله
  async remove(req, res) {
    await Article.findByIdAndDelete(req.params.id);
    res.redirect("/admin/articles");
  }
})();


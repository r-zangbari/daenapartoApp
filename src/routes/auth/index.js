const express = require('express');
const router = express.Router();
const passport = require("passport");
const controller = require('./controller');
const validator = require('./validator');
const path = require('path');
const { emailLimiter } = require("../../middlewares/rateLimit");
const {isLoggined , isAdmin , attachUser} = require('../../middlewares/auth');

router.get('/register', (req, res) => {
    res.render('register',{
      message: null
    });
  });


router.post(
    '/register',
    validator.registerValidator(),
    controller.validate,
    controller.register
    
);



router.get('/login', (req, res) => {
    res.render('login',{
        showResend: false
    });
  });


router.post(
    '/login',
    validator.loginValidator(),
    controller.validate,
    controller.login
);

router.get("/google",
    passport.authenticate("google", { scope: ["profile", "email"] })
);

// callback
router.get("/google/callback",
    passport.authenticate("google", {
        failureRedirect: "/login"
    }),
    (req, res) => {
        res.redirect("/user");
    }
);


router.get('/verify/:token', controller.verifyEmail);


router.get("/resend", (req, res) => {
    res.render("resend", {
        error: null,
        message: null
    });
});


router.get("/forgot", (req, res) => {
    res.render("forgot", { error: null, message: null });
});


router.get("/change-email", (req, res) => {
    res.render("user/change-email", { error: null, message: null , showResend: false});
});


router.get("/change-password", (req, res) => {
    res.render("user/change-password", { error: null, message: null });
});


router.post("/resend-verification", emailLimiter, controller.resendVerification);

router.post("/forgot-password", emailLimiter, controller.forgotPassword);
router.get("/reset-password/:token", controller.resetPasswordForm);
router.post("/reset-password/:token", controller.resetPassword);

router.get("/profile", controller.profile);
router.post("/profile",isLoggined, controller.updateProfile);


router.get("/change-email", controller.changeEmailForm);
router.post("/change-email", controller.changeEmail);
router.get("/verify-email-change/:token", controller.verifyEmailChange);



router.get("/change-password", controller.changePasswordForm);
router.post("/change-password", controller.changePassword);

router.get('/logout', (req, res) => {
    // پاک کردن توکن
    res.clearCookie('token');

    // ریدایرکت به صفحه اصلی یا ورود
    res.redirect('/');
});

module.exports = router;
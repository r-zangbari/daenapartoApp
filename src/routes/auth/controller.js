const controller = require('../controller') 
const _ = require('lodash');
const bcrypt = require('bcryptjs');
const config = require('config');
const jwt = require('jsonwebtoken');
const error = require('../../middlewares/error');
const { render } = require('ejs');
const sendEmail = require("../../../utils/email");
const crypto = require('crypto');
require('dotenv').config();





module.exports = new (class extends controller {
    async register(req, res) {
        try {
            let user = await this.User.findOne({ email: req.body.email });
            if (user) {
                return res.render("register", {
                    error: "این ایمیل قبلاً ثبت شده است"
                });
            }

            const emailToken = crypto.randomBytes(32).toString("hex");

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(req.body.password, salt);

            user = new this.User({
                name: req.body.name,
                username: req.body.username,
                email: req.body.email,
                password: hashedPassword,
                isadmin: req.body.email === process.env.SUPER_ADMIN_EMAIL,
                isVerified: false,
                emailVerifyToken: emailToken,
                emailVerifyExpire: Date.now() + 24 * 60 * 60 * 1000
            });

            await user.save();

            const verifyUrl = `${config.get("base_url")}/auth/verify/${emailToken}`;

            await sendEmail(
                user.email,
                "تأیید ایمیل",
                `<h2>تأیید حساب</h2>
                <p>برای فعال‌سازی حساب روی لینک زیر کلیک کنید:</p>
                <a href="${verifyUrl}">فعال‌سازی حساب</a>`
            );

            return res.render("register", {
                message: "در صورت صحیح بودن ایمیل  لینک تایید ارسال شد"
            });

        } catch (err) {
            if (err.code === 11000) {
                return res.render("register", {
                    error: "این ایمیل قبلاً ثبت شده است"
                });
            }
            throw err;
        }
    }



    async login(req, res) {
        const user = await this.User.findOne({ email: req.body.email });
        if (!user) {
            return res.render("login", {
                error: "ایمیل یا رمز عبور اشتباه است",
                showResend: false
            });
        }

        const isValid = await bcrypt.compare(req.body.password, user.password);
        if (!isValid) {
            return res.render("login", {
                error: "ایمیل یا رمز عبور اشتباه است",
                showResend: false
            });
        }

        if (!user.isVerified) {
            return res.render("login", {
                error: "ابتدا ایمیل خود را تأیید کنید",
                showResend: true
                
            });
        }


        if (!user.isVerified) {
            return res.render("login", {
                error: "ایمیل شما تأیید نشده",
                showResend: true
            });
        }


        const token = jwt.sign({ _id: user.id }, config.get("jwt_key"));

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.redirect("/user");
    }



    async verifyEmail(req, res) {
        const user = await this.User.findOne({
            emailVerifyToken: req.params.token,
            emailVerifyExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.send("لینک نامعتبر یا منقضی شده");
        }

        user.isVerified = true;
        user.emailVerifyToken = undefined;
        user.emailVerifyExpire = undefined;

        await user.save();

        res.render("login", {
            message: "ایمیل شما با موفقیت تأیید شد، حالا لاگین کنید"
        });
    }


    async resendVerification(req, res) {
        try {
            const { email } = req.body;

            if (!email) {
                return res.render("resend", {
                    error: "ایمیل الزامی است"
                });
            }

            const user = await this.User.findOne({ email });

            if (!user) {
                return res.render("resend", {
                    message: "اگر ایمیل وجود داشته باشد، لینک ارسال می‌شود"
                });
            }

            if (user.isVerified) {
                return res.render("resend", {
                    message: "این ایمیل قبلاً تأیید شده است"
                });
            }

            const emailToken = crypto.randomBytes(32).toString("hex");

            user.emailVerifyToken = emailToken;
            user.emailVerifyExpire = Date.now() + 24 * 60 * 60 * 1000;

            await user.save();

            const verifyUrl = `${config.get("base_url")}/auth/verify/${emailToken}`;

            await sendEmail(
                user.email,
                "ارسال مجدد تأیید ایمیل",
                `<a href="${verifyUrl}">تأیید ایمیل</a>`
            );

            return res.render("resend", {
                error: null,
                message: "در صورت وجود ایمیل، لینک ارسال شد"
            });

        } catch (err) {
            console.error("❌ Resend Error:", err);
            return res.render("resend", {
                error: "خطا در ارسال ایمیل، بعداً تلاش کنید",
                message: null
            });
        }
    }



    async forgotPassword(req, res) {
        try {
            const { email } = req.body;

            // پیام عمومی (امنیتی)
            const responseMessage =
                "اگر ایمیل ثبت شده باشد، لینک تغییر رمز ارسال می‌شود";

            const user = await this.User.findOne({ email });
            if (!user) {
                return res.render("forgot", { message: responseMessage ,error: null});
            }

            const resetToken = crypto.randomBytes(32).toString("hex");

            user.resetPasswordToken = resetToken;
            user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 دقیقه
            await user.save();

            const resetUrl =
                `${config.get("base_url")}/auth/reset-password/${resetToken}`;

            await sendEmail(
                user.email,
                "بازیابی رمز عبور",
                `<p>برای تغییر رمز عبور روی لینک زیر کلیک کنید:</p>
                <a href="${resetUrl}">تغییر رمز عبور</a>`
            );

            return res.render("forgot", { message: responseMessage , error: null });

        } catch (err) {
            return res.render("forgot", {
                error: "خطا در ارسال ایمیل"
            });
        }
    }




    async resetPasswordForm(req, res) {
        const user = await this.User.findOne({
            resetPasswordToken: req.params.token,
            resetPasswordExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.send("لینک نامعتبر یا منقضی شده");
        }

        res.render("reset-password", { token: req.params.token,error: null });
    }



    async resetPassword(req, res) {
        const user = await this.User.findOne({
            resetPasswordToken: req.params.token,
            resetPasswordExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.send("لینک منقضی شده");
        }

        user.password = await bcrypt.hash(req.body.password, 10);
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        res.render("login", {
            message: "رمز عبور با موفقیت تغییر کرد",
            showResend: false
        });
    }




    // نمایش پروفایل
    async profile(req, res) {
        res.render("user/profile", {
            user: req.user,
            error: null,
            message: null
        });
    }

    // ویرایش نام و یوزرنیم
    async updateProfile(req, res) {
        try {
            const { name, username, bio, phone, website } = req.body;

            req.user.name = name;
            req.user.username = username;
            req.user.bio = bio;
            req.user.phone = phone;
            req.user.website = website;
            
            await req.user.save();

            res.render("user/profile", {
                user: req.user,
                message: "اطلاعات با موفقیت به‌روزرسانی شد",
                error: null
            });

        } catch (err) {
            res.render("user/profile", {
                user: req.user,
                error: "خطا در ویرایش اطلاعات",
                message: null
            });
        }
    }

    // فرم تغییر رمز
    async changePasswordForm(req, res) {
        res.render("user/change-password", {
            error: null,
            message: null
        });
    }

    // تغییر رمز عبور
    async changePassword(req, res) {
        const { currentPassword, newPassword } = req.body;

        const isValid = await bcrypt.compare(
            currentPassword,
            req.user.password
        );

        if (!isValid) {
            return res.render("user/change-password", {
                error: "رمز فعلی اشتباه است",
                message: null
            });
        }

        req.user.password = await bcrypt.hash(newPassword, 10);
        await req.user.save();

        res.render("user/change-password", {
            message: "رمز عبور با موفقیت تغییر کرد",
            error: null
        });
    }



    // فرم تغییر ایمیل
    changeEmailForm(req, res) {
        res.render("user/change-email", {
            error: null,
            message: null
        });
    }

    // ارسال لینک تأیید
    async changeEmail(req, res) {
        const { newEmail } = req.body;

        const exists = await req.user.constructor.findOne({
            email: newEmail
        });

        if (exists) {
            return res.render("user/change-email", {
                error: "این ایمیل قبلاً ثبت شده",
                message: null
            });
        }

        const token = crypto.randomBytes(32).toString("hex");

        req.user.pendingEmail = newEmail;
        req.user.emailChangeToken = token;
        req.user.emailChangeExpire = Date.now() + 24 * 60 * 60 * 1000;

        await req.user.save();

        const link = `${config.get("base_url")}/auth/verify-email-change/${token}`;

        await sendEmail(
            newEmail,
            "تأیید تغییر ایمیل",
            `
            <h3>تغییر ایمیل</h3>
            <p>برای تأیید ایمیل جدید روی لینک زیر کلیک کنید:</p>
            <a href="${link}">تأیید ایمیل</a>
            `
        );

        res.render("user/change-email", {
            message: "لینک تأیید به ایمیل جدید ارسال شد",
            error: null
        });
    }

    // تأیید ایمیل جدید
    async verifyEmailChange(req, res) {
        const user = await this.User.findOne({
            emailChangeToken: req.params.token,
            emailChangeExpire: { $gt: Date.now() }
        });

        if (!user) {
            return res.send("لینک نامعتبر یا منقضی شده");
        }

        user.email = user.pendingEmail;
        user.pendingEmail = undefined;
        user.emailChangeToken = undefined;
        user.emailChangeExpire = undefined;

        await user.save();

        res.render("user/profile", {
            user,
            message: "ایمیل با موفقیت تغییر کرد",
            error: null
        });
    }


})();


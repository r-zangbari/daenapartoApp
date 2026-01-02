const nodemailer = require("nodemailer");
const config = require("config");

module.exports = async function sendEmail(to, subject, html) {
    const transporter = nodemailer.createTransport({
        host: config.get("email.host"),
        port: config.get("email.port"),
        secure: config.get("email.secure"),
        auth: {
            user: config.get("email.user"),
            pass: config.get("email.pass")
        }
    });

    await transporter.sendMail({
        from: `"My App" <${config.get("email.user")}>`,
        to,
        subject,
        html
    });
};

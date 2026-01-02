// src/startup/passport.js
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../src/models/user");

passport.use(
  new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback'
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({
        $or: [
          { googleId: profile.id },
          { email: profile.emails[0].value }
        ]
      });

      // اگر کاربر قبلاً با ایمیل ثبت‌نام کرده ولی حالا گوگل زده
      if (user && !user.googleId) {
        user.googleId = profile.id;
        user.isVerified = true;
        await user.save();
      }

      // اگر کاربر کاملاً جدیده
      if (!user) {
        user = await User.create({
          googleId: profile.id,
          name: profile.displayName,
          email: profile.emails[0].value,
          avatar: profile.photos?.[0]?.value,
          isVerified: true
        });
      }

      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  })
);

// session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  const user = await User.findById(id);
  done(null, user);
});

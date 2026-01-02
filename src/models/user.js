const mongoose = require('mongoose');
const timestamp = require('mongoose-timestamp');

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    username: {
        type: String,
        unique: true,
        sparse: true   // 👈 مهم
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: false   // 👈 برای Google
    },

    googleId: {
        type: String,
        unique: true,
        sparse: true      // 👈 خیلی مهم
    },

    bio: {
        type: String,
        trim: true,
        maxlength: 300,
        default: ""
    },

    phone: Number,

    website: String,

    isVerified: {
        type: Boolean,
        default: false
    },

    emailVerifyToken: String,
    emailVerifyExpire: Date,

    resetPasswordToken: String,
    resetPasswordExpire: Date,

    emailChangeToken: String,
    emailChangeExpire: Date,
    pendingEmail: String,

    avatar: {
        type: String,
        default: "/uploads/profile/default.svg"
    },

    avatarPublicId: {
        type: String
    },


    isAdmin: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

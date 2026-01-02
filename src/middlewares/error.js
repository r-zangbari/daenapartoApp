const winston = require('winston');

module.exports = (err, req, res, next) => {
    console.error("🔥 REAL ERROR:", err);

    res.status(500).json({
        message: err.message,
        stack: err.stack
    });
};

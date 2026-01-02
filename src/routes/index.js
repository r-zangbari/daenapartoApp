const express = require('express');
const router = express.Router();
const authRouter = require('./auth/index');
const userRouter = require('./user/index');
const adminRouter = require('./admin/index');
const searchRouter = require('./search/index')
const articlesRouter = require('./Article/index');
const {isLoggined , isAdmin , attachUser} = require('../middlewares/auth');
const error = require('../middlewares/error');


router.use('/auth', authRouter);
router.use('/user', isLoggined, userRouter);
router.use('/admin', isLoggined, isAdmin, adminRouter);
router.use("/search", searchRouter);
router.use('/articles' , articlesRouter);

router.use(error);


module.exports = router;
const express = require('express');
const router = express.Router();
const {isLoggined , isAdmin , attachUser} = require('../middlewares/auth');


// router.get("" , (req , res) => {
//     res.render('pages/');
// })

router.get('/', (req, res) => {
    res.render('pages/home');
});

router.get('/articles', (req, res) => {
    res.render('pages/Articles');
});

router.get('/education', (req, res) => {
    res.render('pages/Education');
});

router.get('/process', (req, res) => {
    res.render('pages/process');
});

router.get("/U113",isLoggined , (req , res) => {
    res.render('pages/U113');
})

router.get("/inTimeAndPlace" , (req , res) => {
    res.render('pages/inTimeAndPlace');
})


router.get("/SelfConfidence" , (req , res) => {
    res.render('pages/SelfConfidence');
})


router.get("/MilitaryService" , (req , res) => {
    res.render('pages/MilitaryServicePeriod');
})




module.exports = router;

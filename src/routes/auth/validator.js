const expressValidator = require('express-validator');

const check = expressValidator.check;

module.exports = new class{

    registerValidator(){
        return [
            check('name')
                .not()
                .isEmpty()
                .withMessage('name cant be empty'),

            check('username')
                .not()
                .isEmpty()
                .withMessage('username cant be empty'),

            check('email')
                .isEmail()
                .withMessage('email is invalid'),

                
            check('password')
                .not()
                .isEmpty()
                .withMessage('password cant be empty')
        ]
    }

    loginValidator(){
        return [
            check('email')
                .isEmail()
                .withMessage('email is invalid'),

            check('password')
                .not()
                .isEmpty()
                .withMessage('password cant be empty')
        ]
    }
}
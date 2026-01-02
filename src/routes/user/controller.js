const controller = require('../controller') 
const _ = require('lodash');
const bcrypt = require('bcryptjs');
const config = require('config');
const jwt = require('jsonwebtoken');

module.exports = new (class extends controller {
    async dashboard(req,res){
         res.render("user/dashboard", {
            user: req.user
        });
    }


    async me(req,res){
        this.response({res , data: _.pick(req.user,["name", "email"])});
    }

})();


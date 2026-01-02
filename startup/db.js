
const mongoose = require('mongoose');
const debug = require('debug')("app:main");
const config = require('config');

module.exports = function(){
    mongoose
    .connect(config.get('db.address'))
    .then(()=>debug('connected to mongodb'))
    .catch((_err)=>debug('could not connect to mongodb'));
}
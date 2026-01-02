
const { attachUser,searchValue } = require('../src/middlewares/auth');
const upload = require('../src/routes/profile')
module.exports = function(app,express,path){
    
    app.use(express.json());
    app.use(express.urlencoded({extended : true}));
    app.use(express.static('src/public'));
    app.use(attachUser);
    app.use(searchValue)
    app.set('view engine', 'ejs' );
    app.use("/profile", upload);
    

}



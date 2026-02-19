require('dotenv').config();

const express = require('express');
const expressLayout = require('express-ejs-layouts');
const methodOverride = require('method-override'); //allows us to use PUT and DELETE
const cookieParser = require('cookie-parser'); //allows us to deal with cookies
const MongoStore = require('connect-mongo').default;
const session = require('express-session');

const connectDb = require('./server/config/db');

const app = express();
const PORT = 5000 || process.env.PORT;


//url encoded
//middleware
app.use(express.urlencoded({extended : true}));
app.use(express.json());

app.use(cookieParser());
app.use(methodOverride('_method')); //method override for the Put and Delete

app.use(session({
    secret : 'keyboard cat',
    resave : false ,
    saveUninitialized : true , 
    store : MongoStore.create({
        mongoUrl : process.env.MONGODB_URI
    }),
    //cookie : {maxAge : new Date {Date.now() + (36000000)}} //cookie expiration
}));

//connection
connectDb();

app.use(express.static('public'));

//templating engine
app.use(expressLayout);
app.set('layout' , './layouts/main'); //it makes the "main" file as your template
app.set('view engine' , 'ejs');


app.use('/' , require('./server/routes/main'));
app.use('/' , require('./server/routes/admin'));

app.listen(PORT , () => {
    console.log(`listening on port ${PORT}`);
});
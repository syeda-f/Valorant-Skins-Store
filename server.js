
require('dotenv').config(); //load environment variables from .env file

const path = require('node:path'); //import the path module to work with file and directory paths
const express = require('express');
const session = require('express-session');
const sql_store = require('express-mysql-session')(session); //import the express-mysql-session module to store session data in a MySQL database
const db = require('./config/db');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 
app.use(express.static(path.join(__dirname, 'public')));

const session_store = new sql_store({}, db);
//uses express-session middleware to manage user sessions
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'valorina-secret-key',
    store: session_store,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, 
      maxAge: 1000 * 60 * 21, //keep the user logged in for 21 minutes
    },
  })
);

//middleware to make the user object available in all views
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

app.use('/', require('./routes/skins'));

app.use((req, res) => res.status(404).send('Page not found!!')); 

//error handling middleware
app.use((e, req, res, next) => {
  console.error(e);
  res.status(500).send('Something went wrong or broke!!');
});

const port = process.env.PORT 
app.listen(port, () => console.log(`Running at http://localhost:${port}`));
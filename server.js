
require('dotenv').config(); //load environment variables from .env file

const path = require('node:path'); //import the path module to work with file and directory paths
const express = require('express');
const session = require('express-session');
  
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

//uses express-session middleware to manage user sessions
app.use(session({
  secret: process.env.SESSION_SECRET || 'valorina-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 *60 * 60 * 21 } // 21 hours
}));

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
const bcrypt = require('bcryptjs');
const { rateLimit } = require('express-rate-limit');
const express = require('express');
const db = require('../config/db');
const router = express.Router();

//route to render the home page
router.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

//route to get all skins
router.get('/api/skins', async (req, res, next) => {
  try{
    const [rows] = await db.query('SELECT * FROM skin ORDER BY skinId DESC');
    res.json(rows);
  } catch(e) { 
      next(e);
  }
});

//route to render the product page
router.get('/product/:id', (req, res) => {
  res.render('product');
});

//route to get skin details, reviews & login status in JSON format for the product page
router.get('/api/skins/:id', async (req, res, next) => {
  try {
    const [rows] = await db.execute('SELECT * FROM skin WHERE skinId = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Skin not found' });
    }

    const [reviews] = await db.execute(
      `SELECT r.reviewId, r.stars, r.comment, r.createdAt, c.custName
       FROM review r
       JOIN customer c ON r.custId = c.custId
       WHERE r.skinId = ?
       ORDER BY r.createdAt DESC`,
      [req.params.id]
    );

    res.json({
      skin: rows[0],
      reviews,
      loggedIn: Boolean(req.session && req.session.user),
    });
  } catch (e) {
    next(e);
  }
});


//function to get all distinct categories from the skin table
async function getCategories() {
  const [rows] = await db.execute('SELECT DISTINCT category FROM skin ORDER BY category');
  return rows.map(r => r.category);
}

//route to search skins by name or weapon name, with optional category filter
router.get('/search', async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim().toLowerCase();
    const categories = await getCategories();
    //only accept a category that actually exists in the table
    const category = categories.includes(req.query.category) ? req.query.category : '';

   //search by name, weapon, or category (case-insensitive + typo-friendly)
    let sql_query = `
    SELECT skinId, skinName, category, weaponName, radianites, description, stock, rating, imageOne
    FROM skin
    WHERE (
      LOWER(skinName) LIKE ?
      OR LOWER(weaponName) LIKE ?
      OR LOWER(category) LIKE ?
      OR SOUNDEX(skinName) = SOUNDEX(?)
      OR SOUNDEX(weaponName) = SOUNDEX(?)
      OR SOUNDEX(category) = SOUNDEX(?)
    )
  `;

  const params = [
    `%${q}%`, //partial match
    `%${q}%`,
    `%${q}%`,
    q,  //exact match
    q,
    q
  ];

    if (category) {
      sql_query += ' AND category = ?';
      params.push(category);
    }
    sql_query += ' ORDER BY skinId';

    //execute the query (safe from SQL injection) & render the search results page with the matching skins
    const [skins] = await db.execute(sql_query, params);
    res.render('search', { title: 'Search', skins, q: q, category, categories });
  } catch (e) { next(e); }
});


//route to render the about page
router.get('/about', (req, res) => {
  res.render('about', { title: 'About Us' });
});

//route to render the contact page
router.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us', sent: false });
});

//route to handle contact form submission
router.post('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us', sent: true });
});

//route to render the FAQ page
router.get('/faq', (req, res) => {
  res.render('faq', { title: 'FAQ' });
});

//rate limiter for login attempts (max 4 failed attempts in 17 minutes)
const login_limit = rateLimit({
  windowMs: 17 * 60 * 1000, //time window of 17 minutes
  max: 4,  //maximum number of failed attempts allowed
  skipSuccessfulRequests: true,  //only count failed attempts
  handler: (req, res) =>
    res.status(429).render('login', {
      title: 'Log In',
      errors: ['Too many failed attempts!!! Please try again in 17 minutes.'],
      values: {},
      flash: '',
    }),
});

//route to render the registration page
router.get('/register', (req, res) => {
  res.render('register', { title: 'Register', errors: [], values: {} });
});

router.post('/register', async (req, res, next) => {
  try {
    const custName = (req.body.name || '').trim();
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';
    const confirm_password = req.body.confirm_password || '';
    const phone = (req.body.phone || '').replace(/[\s-]/g, '');
    const acceptsNotifications = req.body.accepts_notif ? 1 : 0;

    //address fields
    const rawHouse = (req.body.houseNumber || '').trim();
    const houseNumber = rawHouse === '' ? null : Number(rawHouse);
    const street = (req.body.street || '').trim();
    const landmark = (req.body.landmark || '').trim();
    const cityName = (req.body.cityName || '').trim();
    const regionName = (req.body.regionName || '').trim();
    const countryCode = (req.body.countryCode || '').trim().toUpperCase();
    const postalCode = (req.body.postalCode || '').trim();

    //validate the input fields and collect any errors
    const errors = [];
    if (!custName) errors.push('Name is required.');
    if (!email || !email.includes('@')) errors.push('Please enter a valid email address.');
    if (password.length < 6) errors.push('Password must be at least 6 characters.');
    if (password !== confirm_password) errors.push('Passwords do not match.');
    if (!phone) errors.push('Phone number is required.');
    if (rawHouse !== '' && Number.isNaN(houseNumber)) errors.push('House number must be a valid number.');
    if (!street) errors.push('Street is required.');
    if (!landmark) errors.push('Landmark is required.');
    if (!cityName) errors.push('City is required.');
    if (!regionName) errors.push('Region is required.');
    if (countryCode.length !== 2) errors.push('Country code must be 2 characters (e.g., SA).');
    if (!postalCode || postalCode.length > 8) errors.push('Postal code is required (max 8 characters).');

    //check if the email or phone number already exists in the database
    if (errors.length === 0) {
      const [existing] = await db.execute(
        'SELECT custId FROM customer WHERE email = ? OR phone = ?',
        [email, phone]
      );
      if (existing.length > 0) {
        errors.push('An account with that email or phone number already exists.');
      }
    }

    //if there are validation errors, re-render the registration page with the errors and previously entered values
    if (errors.length > 0) {
      return res.status(400).render('register', {
        title: 'Register',
        errors,
        values: {
          name: custName,
          email,
          phone,
          houseNumber: rawHouse,
          street,
          landmark,
          cityName,
          regionName,
          countryCode,
          postalCode,
          accepts_notif: acceptsNotifications,
        },
      });
    }

    //hash the password with a salt factor of 11 before storing it in the database
    const hashedPassword = await bcrypt.hash(password, 11);

    //1. insert new customer into the customer table
    const [custResult] = await db.execute(
      `INSERT INTO customer (custName, email, password, phone, acceptsNotifications)
       VALUES (?, ?, ?, ?, ?)`,
      [custName, email, hashedPassword, phone, acceptsNotifications]
    );

    const newCustId = custResult.insertId;

    //2. insert the address into the address table, linking it to the newly created customer
    await db.execute(
      `INSERT INTO address (custId, houseNumber, street, landmark, cityName, regionName, countryCode, postalCode)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [newCustId, houseNumber, street, landmark, cityName, regionName, countryCode, postalCode]
    );

    res.redirect('/login');
  } catch (err) {
    next(err);
  }
});

//route to render the login page
router.get('/login', (req, res) => {
  res.render('login', {
    title: 'Log In',
    errors: [], 
    values: {}, 
    flash: req.query.flash || '', //display any flash messages passed in the query string
  });
});

//route to handle login form submission with rate limiting
router.post('/login', login_limit, async (req, res, next) => {
  try {
    const identifier = (req.body.identifier || '').trim();
    const password = req.body.password || '';

    const is_email = identifier.includes('@'); //determine if the identifier is an email or phone number
    const column = is_email ? 'email' : 'phone'; 
    //normalize the identifier for comparison (lowercase for email, remove spaces and hyphens for phone)
    const value = is_email ? identifier.toLowerCase() : identifier.replace(/[\s-]/g, '');
    
    //query the database for a customer with the given email or phone number
    const [rows] = await db.execute(
      `SELECT custId, custName, password FROM customer WHERE ${column} = ?`,
      [value]
    );

    //check if a matching user was found and if the password matches the hashed password in the database
    const ok = rows.length > 0 && (await bcrypt.compare(password, rows[0].password));
    if (!ok) {
      return res.status(401).render('login', {
        title: 'Log In',
        errors: ['Incorrect login details.'],
        values: { identifier },
        flash: '',
      });
    }

    //save logged-in user in session
    req.session.user = {
      custId: rows[0].custId,
      custName: rows[0].custName,
    };

    res.redirect('/');
  } catch (err) { next(err); }
});

//route to log out
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

//route to render the cart
router.get('/cart', (req, res) => {
  res.render('cart', { title: 'Cart' });
});

//route to get skin details, cart_items & login status in JSON format for the cart page
//name radianites image stock quantity(with + -)
router.get('/api/cart/', async (req, res, next) => {
  try {
    if (!req.session || !req.session.user) {
      return res.status(401).json({error: 'Not logged in'});
    }

    const cust_id = req.session.user.custId;
    const [cart_item] = await db.execute( //get all cart items for the logged-in customer, joining with the skin table to get skin details
      `SELECT s.skinName, s.radianites, s.imageOne, s.stock, c.quantity, c.cartItemId
       FROM cart_item c
       JOIN skin s ON c.skinId = s.skinId
       WHERE c.custId = ?`,
      [cust_id]
    );
    res.json({cart_item, loggedIn: true});
  } catch (e) {
    next(e);
  }
});

//route to add a skin to the cart
router.post('/cart/add', async (req, res, next) => {
  try {
    if (!req.session || !req.session.user) {
      return res.redirect('/login?flash=Please+log+in+to+add+items+to+your+cart!');
    }

    const cust_id = req.session.user.custId;
    const skin_id = Number(req.body.skinId);
    const quant = Math.max(1, Number(req.body.quantity) || 1); //ensure the quantity is at least 1

    //check if the skin exists & has stock available
    const [skin_stock] = await db.execute('SELECT stock FROM skin WHERE skinId = ?', [skin_id]);
    if (skin_stock.length === 0 || skin_stock[0].stock <= 0){
      return res.redirect('/cart');
    }

    const max_stock = skin_stock[0].stock; //get the maximum available stock for the skin

    //check if the skin is already in the cart for this customer
    const [existing] = await db.execute(
      'SELECT quantity FROM cart_item WHERE custId = ? AND skinId = ?',
      [cust_id, skin_id]
    );
    
    //if it exists, update the quantity; otherwise, insert a new row
    if(existing.length > 0) {
      //update the quantity, ensuring it does not exceed the available stock
      const new_quant = Math.min(existing[0].quantity + quant, max_stock);
      await db.execute(
        'UPDATE cart_item SET quantity = ? WHERE custId = ? AND skinId = ?',
        [new_quant, cust_id, skin_id]
      );
    } else { //insert a new row with the quantity, ensuring it does not exceed the available stock
      const insert_quant = Math.min(quant, max_stock);
      await db.execute(
        'INSERT INTO cart_item (custId, skinId, quantity) VALUES (?, ?, ?)',
        [cust_id, skin_id, insert_quant]
      );
    }
    //res.redirect('/cart');
  } catch (e) {
    next(e);
  }
});

//route to update the quantity of a skin in the cart or remove it if quantity is 0
router.put('/api/cart/:cartItemId', async (req, res, next) => {
  try {
    if (!req.session || !req.session.user) {
      return res.status(401).json({error: 'not loggedin!'});
    }
    
    const cust_id = req.session.user.custId;
    const cart_id = Number(req.params.cartItemId);
    const updated_quant = Number(req.body.updatedQuantity);

    await db.execute(
      `UPDATE cart_item c
      JOIN skin s ON c.skinId = s.skinId
      SET c.quantity = LEAST(?, s.stock)
      WHERE c.cartItemId = ? AND c.custId = ?`,
      [updated_quant, cart_id, cust_id]
    );

    res.json({ok: true}); 
  } catch (e) {
    next(e);
  }
});

//route to remove a skin from the cart
router.delete('/api/cart/:cartItemId', async (req, res, next) => {
  try {
    if (!req.session || !req.session.user) {
      return res.status(401).json({error: 'not loggedin!'});
    }
    
    const cust_id = req.session.user.custId;
    const cart_id = req.params.cartItemId;

    //remove the item from the cart
    await db.execute('DELETE FROM cart_item WHERE cartItemId = ? AND custId = ?', [cart_id, cust_id]);
    res.json({ok: true});

  } catch (e) {
    next(e);
  }
});

//route to render checkout page
router.get('/checkout', (req, res) => {
  if (!req.session || !req.session.user) {
    return res.redirect('/login?flash=Please+log+in+to+checkout!');
  }
  res.render('checkout');
});


//to check if coupon code is valid & calculate discount
router.post('/api/checkout/coupon', async (req, res, next) => {
  try {
    if (!req.session || !req.session.user) {
      return res.status(401).json({ error: 'Not logged in!' });
    }

    const code = (req.body.code);
    const subtotal = Number(req.body.subtotal);

    const [rows] = await db.execute(
      'SELECT couponId, code, discountPercent FROM coupon WHERE code = ? AND expiresAt > NOW()', 
      [code]
    );

    if (rows.length === 0) { //if no active coupon found
      return res.status(400).json({ error: 'invalid or expired coupon code!'});
    }

    //calculate discount from coupons %
    const discountAmount = Math.round((subtotal * rows[0].discountPercent)/100);

    res.json({
      couponId: rows[0].couponId,
      code: rows[0].code,
      discountAmount
    });
  } catch (e) {
    next (e);
  }

});

router.get('/api/checkout/address', async (req, res, next) => {
  try {
    if (!req.session || !req.session.user) {
      return res.status(401).json({error: 'not loggedin!'});
    }
    const cust_id = req.session.user.custId;
    const [rows] = await db.execute(
      'SELECT houseNumber, street, landmark, cityName, regionName, countryCode, postalCode FROM address WHERE custId = ?',
      [cust_id]
    );
    res.json({address: rows[0], loggedIn: true});

  } catch (e) {
    next(e);
  }

});


//to add order to orders and ordered items to order_item
router.post('/api/orders', async (req, res, next) => {
  try {
    if (!req.session || !req.session.user) {
      return res.status(401).json({ error: 'Please log in' });
    }
    
    const custId = req.session.user.custId;
    const couponId = req.body.couponId || null;
    const discountAmount = Number(req.body.discountAmount) || 0;
    const total = Number(req.body.total) || 0;
    const paymentType = req.body.paymentmethod || req.body.paymentType || 'cash';
    
    //1. insert new order into the orders table
    const [orderResult] = await db.execute(
      `INSERT INTO orders (custId, couponId, discountAmount, total, paymentType)
      VALUES (?, ?, ?, ?, ?)`,
      [custId, couponId, discountAmount, total, paymentType]
    );

    const newOrderId = orderResult.insertId;

    //2. insert all the items ordered into the order_item table, linking it to the newly created order
    const [items] = await db.execute(
      `SELECT ci.skinId, ci.quantity, s.radianites
       FROM cart_item ci
       JOIN skin s ON ci.skinId = s.skinId
       WHERE ci.custId = ?`,
      [custId]
    );

    for (const item of items) {
      await db.execute(
        `INSERT INTO order_item (orderId, skinId, unitPrice, quantity)
         VALUES (?, ?, ?, ?)`,
        [newOrderId, item.skinId, item.radianites, item.quantity]
      );
    
    await db.execute(
        `UPDATE skin SET stock = stock - ? WHERE skinId = ?`,
        [item.quantity, item.skinId]
      );
    }

    await db.execute('DELETE FROM cart_item WHERE custId = ?', [custId]);
    res.json({ ok: true });
    //res.redirect('/login');
  } catch (err) {
    next(err);
  }
});

//route to render account page
router.get('/account', (req, res) => {
  if (!req.session || !req.session.user) {
    return res.redirect('/login');
  }
  res.render('account');
});


//get profile, address & order details
router.get('/api/account', async (req, res, next) => {
  try {
    const custId = req.session.user.custId;

    const [customer] = await db.execute('SELECT * FROM customer WHERE custId = ?', [custId]);
    const [address] = await db.execute('SELECT * FROM address WHERE custId = ?', [custId]);
    //fetches all orders for user
    const [orders] = await db.execute(
      `SELECT o.orderId, o.placedAt, o.discountAmount, o.total, o.paymentType,
              GROUP_CONCAT(CONCAT(s.skinName, ' (x', oi.quantity, ')') SEPARATOR ', ') AS items
       FROM orders o
       LEFT JOIN order_item oi ON o.orderId = oi.orderId
       LEFT JOIN skin s ON oi.skinId = s.skinId
       WHERE o.custId = ?
       GROUP BY o.orderId
       ORDER BY o.placedAt ASC`,
      [custId]
    );

    res.json({ customer: customer[0], address: address[0], orders });
  } catch (e) {
    next(e);
  }
});

//update profile
router.put('/api/account', async (req, res, next) => {
  try {
    const custId = req.session.user.custId;
    const { custName, email, phone, acceptsNotifications } = req.body; //extract new prifile 

    await db.execute(
      'UPDATE customer SET custName = ?, email = ?, phone = ?, acceptsNotifications = ? WHERE custId = ?',
      [custName, email, phone, acceptsNotifications, custId]
    );

    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

//update address
router.put('/api/account/address', async (req, res, next) => {
  try {
    const custId = req.session.user.custId;
    const { houseNumber, street, landmark, cityName, regionName, countryCode, postalCode } = req.body;

    await db.execute(
      `UPDATE address SET houseNumber = ?, street = ?, landmark = ?, cityName = ?, regionName = ?, countryCode = ?, postalCode = ?
       WHERE custId = ?`,
      [houseNumber, street, landmark, cityName, regionName, countryCode, postalCode, custId]
    );

    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

module.exports = router;

// orderItemId INTEGER AUTO_INCREMENT PRIMARY KEY,
//    orderId INTEGER NOT NULL,
//    skinId INTEGER NOT NULL,
//    unitPrice INTEGER NOT NULL,
//    quantity INTEGER NOT NULL,
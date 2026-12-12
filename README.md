# Valorina Inc. 

Valorina Inc. is an e-commerce website that sells weapon skins for Valorant, a character-based tactical first-person shooter.

## Features

* User registration
* User login and logout with an email address or phone number
* Profile management with order history
* Homepage showing the available skins
* Filtering by category (Melee, Sidearms and Primary)
* Search by skin name, weapon type or category, by text or voice (English)
* Weapon types: Melee, Classic, Shorty, Frenzy, Ghost, Bandit, Sheriff, Stinger, Spectre, Bulldog, Bucky, Judge, Vandal, Phantom, Guardian, Operator, Marshal, Warden, Ares and Odin
* Skin details with images, description, price, stock, reviews and rating
* Adding and managing cart items
* Checkout with coupon codes
* Order placement
* About Us page, Contact Us page, Frequently Asked Questions (FAQ) page


## Security
 
* Passwords are hashed with bcrypt and are never stored as plain text
* Parameterized queries are used to prevent SQL injection
* Login is limited to 4 failed attempts in 14 minutes
* Sessions are stored in MySQL and expire after 19 minutes of inactivity
* Users can change only the items in their own cart
* Database credentials are stored in a `.env` file

## Installation

The project requires Node.js and a MySQL server.

1. Clone the repository and open its folder:

   ```bash
   git clone https://github.com/syeda-f/Valorant-Skins-Store.git
   cd Valorant-Skins-Store
   ```

2. The dependencies are included in the repository. If any are missing, install them:
 
   ```bash
   npm install
   ```

3. Create the database. **Note: this step deletes any existing tables of this project.**
 
   ```bash
   mysql -u root -p -e "source init-db.sql"
   ```

4. Create a `.env` file with the following settings:
 
   ```env
   PORT=3000
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=user
   DB_PASSWORD=password
   DB_NAME=valorant_skin_store
   SESSION_SECRET=a_long_random_string
   ```

5. Start the server:
 
   ```bash
   node server.js
   ```
## Coupon Codes
 
| Code | Discount | Status |
| --- | --- | --- |
| `WELCOME10` | 10% | Valid until the end of 2027 |
| `SKIN20` | 20% | Valid until the end of 2027 |
| `EXPIRED50` | 50% | Expired (included for testing) |

## Project Structure
 
```
├── server.js          # Application setup
├── config/db.js       # Database connection
├── routes/skins.js    # Pages and API routes
├── views/             # Page templates
├── public/            # Stylesheets, scripts and images
└── init-db.sql        # Database schema and sample data
```

## Tech Stack
 
Node.js | Express | EJS | HTML | CSS | JavaScript | MySQL | bcryptjs | express-session | express-rate-limit | express-mysql-session | Web Speech API

## Built By

Syeda Fatima M & Zunairah Ibstisam K

## Disclaimer
 
Valorina Inc. is not affiliated with or endorsed by Riot Games.
 

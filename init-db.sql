-- Active: 1796800021878@@127.0.0.1@3306@valorant_skin_store
CREATE DATABASE IF NOT EXISTS valorant_skin_store CHARACTER SET utf8mb4;
USE valorant_skin_store;

DROP TABLE IF EXISTS review;
DROP TABLE IF EXISTS shipment;
DROP TABLE IF EXISTS order_item;
DROP TABLE IF EXISTS cart_item;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS coupon;
DROP TABLE IF EXISTS address;
DROP TABLE IF EXISTS skin;
DROP TABLE IF EXISTS customer;

CREATE TABLE customer (
   custId INTEGER AUTO_INCREMENT PRIMARY KEY,
   custName VARCHAR(200) NOT NULL,
   password VARCHAR(255) NOT NULL,
   email VARCHAR(100) NOT NULL UNIQUE,
   phone VARCHAR(12) NOT NULL UNIQUE,
   acceptsNotifications BOOLEAN NOT NULL DEFAULT 0,
   createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE address (
   addressId INTEGER AUTO_INCREMENT PRIMARY KEY,
   custId INTEGER NOT NULL,
   houseNumber INTEGER,
   street VARCHAR(100) NOT NULL,
   landmark VARCHAR(100) NOT NULL,
   cityName VARCHAR(50) NOT NULL,
   regionName VARCHAR(50) NOT NULL,  
   countryCode CHAR(2) NOT NULL,
   postalCode VARCHAR(8) NOT NULL,    
   FOREIGN KEY (custId) REFERENCES customer(custId) ON DELETE CASCADE
);

CREATE TABLE skin (
   skinId INTEGER AUTO_INCREMENT PRIMARY KEY,
   skinName VARCHAR(100) NOT NULL,
   category  ENUM('Melee', 'Sidearms', 'Primary') NOT NULL,
   weaponName ENUM('Melee', 'Classic', 'Shorty', 'Frenzy', 'Bandit', 'Ghost', 'Sheriff', 'Stinger', 'Spectre', 'Bulldog', 'Bucky', 'Judge', 'Vandal', 'Phantom', 'Guardian', 'Operator', 'Marshal', 'Warden', 'Ares', 'Odin') NOT NULL,
   radianites INTEGER NOT NULL,
   description TEXT NOT NULL,
   rating DECIMAL(2,1) NOT NULL DEFAULT 0,
   stock INTEGER NOT NULL DEFAULT 0,
   imageOne VARCHAR(300) NOT NULL,
   imageTwo VARCHAR(300) NOT NULL,
   imageThree VARCHAR(300) NOT NULL
);

CREATE TABLE cart_item (
   cartItemId INTEGER AUTO_INCREMENT PRIMARY KEY,
   custId INTEGER NOT NULL,
   skinId INTEGER NOT NULL,
   quantity INTEGER NOT NULL DEFAULT 1,
   UNIQUE (custId, skinId),
   FOREIGN KEY (custId) REFERENCES customer(custId) ON DELETE CASCADE,
   FOREIGN KEY (skinId) REFERENCES skin(skinId) ON DELETE CASCADE
);

CREATE TABLE coupon (
   couponId INTEGER AUTO_INCREMENT PRIMARY KEY,
   code VARCHAR(30) NOT NULL UNIQUE,
   discountPercent TINYINT NOT NULL CHECK (discountPercent BETWEEN 1 AND 100),
   expiresAt DATETIME NOT NULL
);

CREATE TABLE orders (
   orderId INTEGER AUTO_INCREMENT PRIMARY KEY,
   custId INTEGER NOT NULL,
   couponId INTEGER NULL,
   discountAmount INTEGER NOT NULL DEFAULT 0,
   total INTEGER NOT NULL,
   paymentType ENUM('cash', 'card', 'kidney', 'kalakhand', 'biryani') NOT NULL,
   deliveryType ENUM('delivery', 'pickup', 'helicopter') NOT NULL DEFAULT 'delivery',
   placedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
   FOREIGN KEY (custId) REFERENCES customer(custId),
   FOREIGN KEY (couponId) REFERENCES coupon(couponId) ON DELETE SET NULL
);

CREATE TABLE order_item (
   orderItemId INTEGER AUTO_INCREMENT PRIMARY KEY,
   orderId INTEGER NOT NULL,
   skinId INTEGER NOT NULL,
   unitPrice INTEGER NOT NULL,
   quantity INTEGER NOT NULL,
   FOREIGN KEY (orderId) REFERENCES orders(orderId) ON DELETE CASCADE,
   FOREIGN KEY (skinId) REFERENCES skin(skinId) ON DELETE CASCADE
);

-- CREATE TABLE shipment (
--    shipmentId INTEGER AUTO_INCREMENT PRIMARY KEY,
--    orderId INTEGER NOT NULL,
--    shippedAt DATETIME NULL,
--    deliveredAt DATETIME NULL,
--    trackingNumber VARCHAR(100) NOT NULL,
--    FOREIGN KEY (orderId) REFERENCES orders (orderId) ON DELETE CASCADE
-- );

CREATE TABLE review (
   reviewId INTEGER AUTO_INCREMENT PRIMARY KEY,
   stars TINYINT NOT NULL CHECK (stars BETWEEN 0 AND 5), 
   comment TEXT NOT NULL,
   custId INTEGER NOT NULL,
   skinId INTEGER NOT NULL,
   createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
   FOREIGN KEY (custId) REFERENCES customer(custId) ON DELETE CASCADE,
   FOREIGN KEY (skinId) REFERENCES skin(skinId) ON DELETE CASCADE
);



-- creating five initial users
INSERT INTO customer(custName, password, email, phone) VALUES
   ('Zizi', '$2b$11$.zjoHooTE1kajkV6FN9zkO/r3dUaHo/3c.DKv.hLG57u3Dclnt0x2', 'zizi@gmail.com', '962345678321'),
   ('Bread', '$2b$11$Qe5VSiPD7uXKRJ4K3dWw1uwx1jtA3w0FOklcLonx4SzGOlqtl51v6', 'panadera67@gmail.com', '967676767676'),
   ('Windi', '$2b$11$VteU7uERAVBkR6IECMLPTuYA/HoGLhs/ZpZLwYREwDuKsUg/cEj0e', 'windthelvp@gmail.com', '912345678908'),
   ('Kakdi', '$2b$11$f9u1aTQk9c4CnEODj9FO8OZCioN7n6DhyzFETdsuUnbYdSLnThl3q', 'jacob@gmail.com', '965826450263'),
   ('Bhindi', '$2b$11$giI0GxDbIcoZlQN/41DNf.CyQgdTq.bkbZ18S5lNzN1Ai8Y/ABi3W', 'pawesomecat@gmail.com', '954185273543');

-- creating addresses for the initial users
INSERT INTO address(custId, houseNumber, street, landmark, cityName, regionName, countryCode, postalCode) VALUES
   (1, 76, 'Kabsa Street', 'Naval Base', 'Al-Jubail', 'Eastern Province', 'SA', '57676767'),
   (2, 89, '7 Tombs Road', 'Golconda Fort', 'Gachibowli', 'Hyderabad', 'IN', '55672174'),
   (3, 36, 'Azad Kashmir Street', 'Rawal Lake', 'Rawalpindi', 'Punjab', 'PK', '56789962'),
   (4, 12, 'Biryani Street', 'BTM Water Tank', 'Bengaluru', 'Karnataka', 'IN', '578739'),
   (5, 42, 'Heavens Highway', 'Twin Towers', 'Istanbul', 'Turkiye', 'TR', '629537');

-- creating skins
INSERT INTO skin(skinName, category, weaponName, radianites, description, rating, stock, imageOne, imageTwo, imageThree) VALUES
   ('Bubblegum Deathwish Chainsaw', 'Melee', 'Melee', 4350, 'A loud pink and blue chainsaw that looks like candy but sounds like trouble.', 0, 50, '/images/bubblegum.png', '/images/bubblegum2.png', '/images/bubblegum3.png'),
   ('Oni Claw', 'Melee', 'Melee', 3200, 'Dark red and black claws inspired by the fierce Japanese Oni demon.', 0, 40, '/images/oniclaw.png', '/images/oniclaw2.png', '/images/oniclaw3.png'),
   ('Sakura Classic', 'Sidearms', 'Classic', 1275, 'Soft pink cherry blossoms spread across a clean, light design.', 0, 100, '/images/classic.png', '/images/classic2.png', '/images/classic3.png'),
   ('Jellybeam Shorty', 'Sidearms', 'Shorty', 850, 'Bright, chewy jellybean colours with a fun, playful shine.', 0, 80, '/images/shorty.png', '/images/shorty2.png', '/images/shorty3.png'),
   ('Holomoku Frenzy', 'Sidearms', 'Frenzy', 1275, 'Traditional Hawaiian weapons, made with Koa wood, string, shark teeth and decorated with gems and carved patterns.', 0, 70, '/images/frenzy.png', '/images/frenzy2.png', '/images/frenzy3.png'),
   ('Aeris Bandit', 'Sidearms', 'Bandit', 2375, 'A new form of visual art that revolves around the theme of aeromancers; masters of magic who use enchanted cards.', 0, 35, '/images/bandit.png', '/images/bandit2.png', '/images/bandit3.png'),
   ('Gaia''s Vengeance Ghost', 'Sidearms', 'Ghost', 2000, 'Green vines and stone-like details make it look like nature is fighting back.', 0, 60, '/images/ghost.png', '/images/ghost2.png', '/images/ghost3.png'),
   ('Kuronami Sheriff', 'Sidearms', 'Sheriff', 1750, 'A dark, stormy design inspired by a rolling black wave.', 0, 90, '/images/sheriff.png', '/images/sheriff2.png', '/images/sheriff3.png'),
   ('Sovereign Stinger', 'Primary', 'Stinger', 1775, 'An elegant, ethereal skin set with a regal white and gold design.', 0, 50, '/images/stinger.png', '/images/stinger2.png', '/images/stinger3.png'),
   ('Evori Dreamwings Spectre', 'Primary', 'Spectre', 2500, 'Soft glowing wings and dreamy colours that look like they came from a fairy tale.', 0, 40, '/images/spectre.png', '/images/spectre2.png', '/images/spectre3.png'),
   ('Neptune Bulldog', 'Primary', 'Bulldog', 1800, 'Deep ocean blues and sea-green shine, like something pulled from the bottom of the sea.', 0, 70, '/images/bulldog.png', '/images/bulldog2.png', '/images/bulldog3.png'),
   ('Artisan Bucky', 'Primary', 'Bucky', 1670, 'A combination of porcelain and gold with intricate blue details of an Asian background.', 0, 60, '/images/bucky.png', '/images/bucky2.png', '/images/bucky3.png'),
   ('POLYfox Judge', 'Primary', 'Judge', 1400, 'Sharp, folded shapes in warm orange, like a paper fox that came to life.', 0, 80, '/images/judge.png', '/images/judge2.png', '/images/judge3.png'),
   ('Avalanche Vandal', 'Primary', 'Vandal', 3000, 'Icy white and blue with a cold, snowy finish.', 0, 50, '/images/vandal.png', '/images/vandal2.png', '/images/vandal3.png'),
   ('Doodle Buds Phantom', 'Primary', 'Phantom', 2700, 'Looks hand-drawn, with cute scribbles and little doodle faces all over.', 0, 40, '/images/phantom.png', '/images/phantom2.png', '/images/phantom3.png'),
   ('Ego Guardian', 'Primary', 'Guardian', 1900, 'Clean, bold lines and a proud, confident style.', 0, 70, '/images/guardian.png', '/images/guardian2.png', '/images/guardian3.png'),
   ('Spline Operator', 'Primary', 'Operator', 3500, 'Smooth, flowing curves in cool colours, like a drawing made with one long line.', 0, 60, '/images/operator.png', '/images/operator2.png', '/images/operator3.png'),
   ('Nocturnum Marshal', 'Primary', 'Marshal', 2175, 'A dark, ritualistic and spectral gun with glowing cores, soul-themed animations, and a reactive finisher.', 0, 80, '/images/marshal.png', '/images/marshal2.png', '/images/marshal3.png'),
   ('Galleria Warden', 'Primary', 'Warden', 2300, 'Looks like a piece of modern art with bold shapes and colours.', 0, 90, '/images/warden.png', '/images/warden2.png', '/images/warden3.png'),
   ('Mystbloom Ares', 'Primary', 'Ares', 2400, 'Flowers wrapped in drifting purple mist, pretty and mysterious.', 0, 50, '/images/ares.png', '/images/ares2.png', '/images/ares3.png'),
   ('Dolmir''s Revenge Odin', 'Primary', 'Odin', 2800, 'Dark, angry and full of fire, like a creature breaking free.', 0, 100, '/images/odin.png', '/images/odin2.png', '/images/odin3.png');

-- creating reviews for initialized skins
INSERT INTO review (stars, comment, custId, skinId) VALUES
(3, 'It looks pretty fire but the animation could be smoother :/', 4, 1),
(5, 'ABSOLUTELY BEAUTIFUL ❤️❤️❤️', 1, 1),
(4, 'Sooo cooooot!!! Matches Yoru mains!', 3, 2),
(5, 'GARR!!! ferocious & daunting :)))', 2, 2),
(2, 'Nice but not quite worth so many radianites :(((', 5, 3),
(4, 'BOOTIFUL 🤩 in love with this!!!', 4, 3),
(5, 'no comments just ⭐⭐⭐⭐⭐', 1, 4),
(2, 'Very plain and boring. Do better @RiotGames', 2, 5),
(5, 'Kawaiiiii😍 100% RECOMMENDED GUYS', 5, 5),
(4, 'Looks absolutely ethereal! Cant wait to get in headshots with this beauty XX', 5, 6),
(3, 'could use a little more flash?', 3, 7),
(2, 'bleh. make smarter purchases than this skin everyone 👎👎👎', 2, 7),
(1, 'This is soo ugly XDXD looks like a zombie 💀', 5, 8),
(5, 'very cute. clean animation. reasonable price. 67', 1, 8),
(3, 'AbSoLutElY gOrGeOuS ✨ Too expensive though, I''d need to sell a kidney to afford it 😭', 4, 9),
(2, 'An absolute waste of my money smh 🙄 Dont get this trash gang 🥀', 2, 10),
(5, 'very very bougie. me likey. ❤️', 5, 10),
(4, 'I''d die to land headshots with this skinnnnn', 3, 11),
(2, 'I can make a better design with my eyes closed & my hands tied 🤦🏼‍♀️', 1, 11),
(1, 'Ew. Dont tell me the designers get paid to make junk like this....', 2, 12),
(4, 'My all-time favourite is the ice variant!!! I would sell my soul to eat it.', 4, 12),
(5, 'There was a huge delay in the delivery of the product. dont recommend 🙅🏼‍♀️', 5, 13);



-- creating coupons (EXPIRED50 expired on purpose to test coupon validation)
INSERT INTO coupon (code, discountPercent, expiresAt) VALUES
   ('WELCOME10', 10, '2027-12-31 23:59:59'),
   ('SKIN20', 20, '2027-12-31 23:59:59'),
   ('EXPIRED50', 50, '2025-05-01 00:00:00');



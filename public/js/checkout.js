// Display logged-in users products from cart
async function loadCheckout() {
    const res = await fetch('/api/cart');
    if (!res.ok) {
        document.getElementById('checkout-message').textContent = 'Something went wrong!';
        return;
    }
    const { checkout_item } = await res.json(); //destructure the checkout_item array from the response
    const tbody = document.querySelector('tbody');
    if (checkout_item.length === 0){
        tbody.innerHTML = ''; //clear the table body if the cart was empty
        document.getElementById('checkout-message').textContent = 'Cart is Empty!';
        return;
    }
    document.getElementById('checkout-message').textContent = '';
    tbody.innerHTML = checkout_item.map(c => `
        <tr>
            <td> <img src="${c.imageOne}" style="width:30%" alt="${c.skinName}"> </td>
            <td> ${c.skinName} </td>
            <td> ${c.radianites} <img src="/images/radianites.png" alt="Radianites" width="50" height="50"> </td>
            <td> ${c.quantity} </td>
        </tr>
`).join('');
}

// discount/coupon code application (fetch)
async function applyCoupon() {
    const code = document.getElementById('coupcode')

    const res = await fetch('/api/checkout/coupon', { 
        method: 'POST'
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({code, })
    }

    )
    
}

// shipping address form (fetch & update)


// payment method selection (Cash on Delivery simulation is enough)


// order summary/details (subtotal discount total)


// confirm (alert: order placed successfully! redirect to home. add to orders, order_item. remove from stock.)
orderBtn.addEventListener('click', async () => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (res.ok) { 
        alert('Order Placed Successfully!!!');
    } else {
        const err = await res.json();
        alert(err.error);
    }
});


// CREATE TABLE orders (
//    orderId INTEGER AUTO_INCREMENT PRIMARY KEY,
//    custId INTEGER NOT NULL,
//    couponId INTEGER NULL,
//    discountAmount INTEGER NOT NULL DEFAULT 0,
//    total INTEGER NOT NULL,
//    paymentType ENUM('cash', 'card', 'kidney', 'kalakhand', 'biryani') NOT NULL,
//    deliveryType ENUM('delivery', 'pickup', 'helicopter') NOT NULL DEFAULT 'delivery',
//    placedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
//    FOREIGN KEY (custId) REFERENCES customer(custId),
//    FOREIGN KEY (couponId) REFERENCES coupon(couponId) ON DELETE SET NULL
// );

// CREATE TABLE order_item (
//    orderItemId INTEGER AUTO_INCREMENT PRIMARY KEY,
//    orderId INTEGER NOT NULL,
//    skinId INTEGER NOT NULL,
//    unitPrice INTEGER NOT NULL,
//    quantity INTEGER NOT NULL,
//    FOREIGN KEY (orderId) REFERENCES orders(orderId) ON DELETE CASCADE,
//    FOREIGN KEY (skinId) REFERENCES skin(skinId) ON DELETE CASCADE
// );
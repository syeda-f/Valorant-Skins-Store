
let subtotal = 0;
let discountAmount = 0;
let appliedCoup = '';

const form = document.getElementById('checkout-form');
const orderBtn = document.getElementById('orderBtn');

// fetch & display logged-in users cart items in checkout table
async function loadCheckout() {
    const res = await fetch('/api/cart');
    if (!res.ok) {
        document.getElementById('checkout-message').textContent = 'Something went wrong!';
        return;
    }
    const { cart_item } = await res.json(); //destructure the checkout_item array from the response
    const tbody = document.querySelector('tbody');

    if (cart_item.length === 0){
        tbody.innerHTML = ''; //clear the table body if the cart was empty
        document.getElementById('checkout-message').textContent = 'Cart is Empty!';
        return;
    }
    document.getElementById('checkout-message').textContent = '';
    
    //render each cart item & add its cost to subtotal
    tbody.innerHTML = cart_item.map(c => {
        subtotal += Number(c.radianites) * Number(c.quantity);
        return `
            <tr class="checkout-tr">
                <td> <img src="${c.imageOne}" style="width:30%" alt="${c.skinName}"> </td>
                <td> ${c.skinName} </td>
                <td> ${c.radianites} <img src="/images/radianites.png" alt="Radianites" width="20" height="20"> </td>
                <td> ${c.quantity} </td>
            </tr>
        `;
    }).join('');
    orderSummary();
}

//prefill shipping address fields 
document.addEventListener('DOMContentLoaded', async () => {
    const res = await fetch(`/api/checkout/address`);
    const { address } = await res.json();
    document.getElementById('houseNumber').value = address.houseNumber;
    document.getElementById('street').value = address.street;
    document.getElementById('landmark').value = address.landmark;
    document.getElementById('cityName').value = address.cityName;
    document.getElementById('regionName').value = address.regionName;
    document.getElementById('countryCode').value = address.countryCode;
    document.getElementById('postalCode').value = address.postalCode;

    orderSummary();
});

//validate entered coupon code & calculate discount amount
async function applyCoupon() {
    const code = document.getElementById('coupcode')
    
    const res = await fetch('/api/checkout/coupon', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: code.value, subtotal })
    });

    const result = await res.json(); 
    if (res.ok) {
        discountAmount = result.discountAmount;
        appliedCoup = code.value;
        alert(`Coupon applied! Discount: ${result.discountAmount}`);
    } else {
        discountAmount = 0;
        appliedCoup = '';
        alert(`Failed to apply coupon: ${result.error}`);
    }
    orderSummary(); //refresh the order summary after applying the coupon
}

// order summary/details (subtotal discount total address)
async function orderSummary() {
    const summary = document.getElementById('order-summary');
    const total = subtotal - discountAmount;

    const house = document.getElementById('houseNumber').value;
    const street = document.getElementById('street').value;
    const landmark = document.getElementById('landmark').value;
    const city = document.getElementById('cityName').value;
    const region = document.getElementById('regionName').value;
    const country = document.getElementById('countryCode').value;
    const postal = document.getElementById('postalCode').value;

    const fullAddress = [house, street, landmark, city, region, country, postal]
        .filter(Boolean)
        .join(', ');

    summary.innerHTML = `
        <h4>Order Summary</h3>
        <h5>Subtotal: ${subtotal}</h5>
        <h5>Discount: ${discountAmount}</h5>
        <h4>Total: ${total}</h4>
        <p><strong>Shipping Address: </strong>${fullAddress}</p>
    `;
    
}

//refresh the summary whenever user edits any form field
form.addEventListener('input', orderSummary);

// confirm (alert: order placed successfully! redirect to home. add to orders, order_item. remove from stock.)
orderBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    const form = document.getElementById('checkout-form');
    const data = Object.fromEntries(new FormData(form).entries());
    data.discountAmount = discountAmount;
    data.total = subtotal - discountAmount;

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


loadCheckout();


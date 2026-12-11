
async function loadAccount() {
    const res = await fetch('/api/account');
    if (!res.ok) return;

    const { customer, address, orders } = await res.json();

    document.getElementById('custName').value = customer.custName;
    document.getElementById('email').value = customer.email;
    document.getElementById('phone').value = customer.phone;
    document.getElementById('acceptsNotifications').checked = customer.acceptsNotifications == 1;

    document.getElementById('houseNumber').value = address.houseNumber;
    document.getElementById('street').value = address.street;
    document.getElementById('landmark').value = address.landmark;
    document.getElementById('cityName').value = address.cityName;
    document.getElementById('regionName').value = address.regionName;
    document.getElementById('countryCode').value = address.countryCode;
    document.getElementById('postalCode').value = address.postalCode;

    //order history
    const tbody = document.getElementById('orders-tbody');
    tbody.innerHTML = orders.map(o => `
        <tr>
            <td>${o.orderId}</td>
            <td>${o.placedAt}</td>
            <td>${o.discountAmount}</td>
            <td>${o.total}</td>
            <td>${o.paymentType}</td>
        </tr>
    `).join('');
}

//save prodile
document.getElementById('profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const res = await fetch('/api/account', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            custName: document.getElementById('custName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            acceptsNotifications: document.getElementById('acceptsNotifications').checked ? 1 : 0
        })
    });
    if (res.ok) alert('profile updated!');
});

//save address
document.getElementById('address-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const res = await fetch('/api/account/address', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            houseNumber: document.getElementById('houseNumber').value,
            street: document.getElementById('street').value,
            landmark: document.getElementById('landmark').value,
            cityName: document.getElementById('cityName').value,
            regionName: document.getElementById('regionName').value,
            countryCode: document.getElementById('countryCode').value,
            postalCode: document.getElementById('postalCode').value
        })
    });
    if (res.ok) alert('address updated!');
});

loadAccount();
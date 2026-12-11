
async function loadAccount() {
    const res = await fetch('/api/account');
    if (!res.ok) return;

    const { customer, address, orders } = await res.json();

    //populate profile form fields
    document.getElementById('custName').value = customer.custName;
    document.getElementById('email').value = customer.email;
    document.getElementById('phone').value = customer.phone;
    document.getElementById('acceptsNotifications').checked = customer.acceptsNotifications == 1;

    //populate shipping address form fields
    document.getElementById('houseNumber').value = address.houseNumber;
    document.getElementById('street').value = address.street;
    document.getElementById('landmark').value = address.landmark;
    document.getElementById('cityName').value = address.cityName;
    document.getElementById('regionName').value = address.regionName;
    document.getElementById('countryCode').value = address.countryCode;
    document.getElementById('postalCode').value = address.postalCode;

    //render order history sequentially starting from 1
    const tbody = document.getElementById('orders-tbody');
    tbody.innerHTML = orders.map((o, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${new Date(o.placedAt).toLocaleDateString()}</td>
            <td>${o.items || '-'}</td>
            <td>${o.total}</td>
            <td>${o.paymentType}</td>
        </tr>
    `).join('');
}

//handles profile form submission & sends updated details 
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

//handles address form submission & sends updated address to server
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
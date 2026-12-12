async function loadCart() {
    const res = await fetch('/api/cart');
    if (!res.ok) {
        document.getElementById('cart-message').textContent = 'Something went wrong!';
        return;
    }
    const { cart_item } = await res.json(); //destructure the cart_item array from the response
    const tbody = document.querySelector('tbody');

    if (cart_item.length === 0){
        tbody.innerHTML = ''; //clear the table body if the cart is empty
        document.getElementById('cart-message').textContent = 'Cart is Empty!';
        return;
    }

    document.getElementById('cart-message').textContent = '';

    tbody.innerHTML = cart_item.map(c => `
        
        <tr class="cart-row">
            <td> <img class="cart-img-cell" src="${c.imageOne}" style="width:40%" alt="${c.skinName}"> </td>
            <td> ${c.skinName} </td>
            <td style="align-items:center;"> <span> ${c.radianites} <img src="/images/radianites.png" alt="Radianites" width="15" height="15"> </span> </td>
            <td> ${c.stock} </td>
            <td>
                <button type="button" onclick="updateQuantity(${c.cartItemId}, ${c.quantity + 1})"> + </button>
                ${c.quantity} 
                <button type="button" onclick="updateQuantity(${c.cartItemId}, ${c.quantity - 1})"> - </button>
            </td>
            <td> 
                <button type="button" onclick="deleteItem(${c.cartItemId})"> <img src="/images/delete.png" alt="Delete" width="30" height="30"> </button>
            </td>
        </tr>
        
`).join('');
    
}

async function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    const res = await fetch(`/api/cart/${id}`, { method: 'DELETE' });
    if (res.ok) {
    loadCart();
    } else {
        alert('Could not remove item');
    }
}

async function updateQuantity(id, updatedQuantity){
    
    if (updatedQuantity <= 0) {//if the updated quantity is less than or equal to 0, confirm deletion
        if (!confirm('Are you sure you want to delete this item?')) return;
        const res = await fetch(`/api/cart/${id}`, { method: 'DELETE' });
        if (res.ok) loadCart();
    }

    const res = await fetch(`/api/cart/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ updatedQuantity })
    });
    if (res.ok) { 
        loadCart();
    } else {
        const err = await res.json();
        alert(err.error);
    }
}

loadCart();

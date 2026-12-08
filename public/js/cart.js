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
        <tr>
            <td> <img src="${c.imageOne}" style="width:40%" alt="${c.skinName}"> </td>
            <td> ${c.skinName} </td>
            <td> <span> ${c.radianites} <img src="/images/radianites.png" alt="Radianites" width="65" height="40"> </span> </td>
            <td> ${c.stock} </td>
            <td> ${c.quantity}+
                <button type="button" onclick="updateQuantity(${c.cartItemId}, ${c.quantity + 1})"> + </button>
                ${c.quantity} 
                <button type="button" onclick="updateQuantity(${c.cartItemId}, ${c.quantity - 1})"> - </button>
            </td>
            <td> 
                <button type="button" onclick="deleteItem(${c.cartItemId})"> <img src="/images/delete.png" alt="Delete" width="30" height="30"> </button>
            </td>
        </tr>
`).join('');

//onclick="deleteItem(${c.cartItemId})
 // Delete when button is clicked
// Attach listener to every delete button in the table
// document.querySelectorAll('.deleteBtn').forEach(btn => {
//   btn.addEventListener('click', async () => {
//     const selectedId = btn.dataset.cartItemId;
//     if (!confirm('Are you sure you want to delete this item?')) return;

//     const res = await fetch(`/api/cart/${selectedId}`, { method: 'DELETE' });
//     if (res.ok) {
//       alert('Item removed from cart.');
//       loadCart();
//     }
//   });
// });
    
}

async function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    const res = await fetch(`/api/cart/${id}`, { method: 'DELETE' });
    if (res.ok) {
    loadCart();
    } else {
        alert('couldnt remove item');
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
// async function deleteItem(cartItemId){
//     //const deleteBtn = document.getElementById('deleteBtn');
//     //deleteBtn.addEventListener('click', async () => {
//     //const selectedId = cartItemId;
//     if (!confirm('Are you sure you want to delete this item?')) return;
//     const res = await fetch(`/api/cart/${cartItemId}`, { method: 'DELETE' });
//     if (res.ok) {
//         alert('Cart Item deleted successfully');
//         loadCart();
//     } else {
//         alert('kys!!! loserr. couldnt delete itemim ur baby. u lagging')
//     }
//     //});
// }


// CREATE TABLE cart_item (
//    cartItemId INTEGER AUTO_INCREMENT PRIMARY KEY,
//    custId INTEGER NOT NULL,
//    skinId INTEGER NOT NULL,
//    quantity INTEGER NOT NULL DEFAULT 1,"
//    UNIQUE (custId, skinId),
//    FOREIGN KEY (custId) REFERENCES customer(custId) ON DELETE CASCADE,
//    FOREIGN KEY (skinId) REFERENCES skin(skinId) ON DELETE CASCADE
// );
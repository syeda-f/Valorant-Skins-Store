async function loadCart() {
    const res = await fetch('/api/cart');
    if (!res.ok) {
        document.getElementById('cart-message').textContent = 'Something went wrong!';
        return;
    }
    const { cart_item } = await res.json();
    
    if (cart_item.length === 0){
        document.getElementById('cart-message').textContent = 'Cart is Empty!';
        return;
    }
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = cart_item.map(c => `
        <tr>
            <td> <img src="${c.imageOne}" style="width:40%" alt="${c.skinName}"> </td>
            <td> ${c.skinName} </td>
            <td> <span> ${c.radianites} <img src="/images/radianites.png" alt="Radianites" width="65" height="40"> </span> </td>
            <td> ${c.stock} </td>
            <td> ${c.quantity}+
                <button type="button" onclick="updateQuantity(${c.cartItemId}, ${c.quantity}+1)"> + </button>
                ${c.quantity} 
                <button type="button" onclick="updateQuantity(${c.cartItemId}, ${c.quantity}-1)"> - </button>
            </td>
            <td> 
                <button type="button" id="deleteBtn"> <img src="/images/delete.png" alt="Delete" width="30" height="30"> </button>
            </td>
        </tr>
`).join('');

//onclick="deleteItem(${c.cartItemId})
 // Delete when button is clicked
    const deleteBtn = document.getElementById('deleteBtn');
    deleteBtn.addEventListener('click', async () => {
        const selectedId = cart_item.cartItemId;
        if (!confirm('Are you sure you want to delete this student?')) return;
        const res = await fetch(`/api/cart/${selectedId}`, { method: 'DELETE' });
        if (res.ok) { alert('ur mom');}
    });
}

loadCart();

async function updateQuantity(id, updatedQuantity){
    const selectedId = id;
    //const updatedQuantity = (document.getElementById('quantity'),value) + n;
    const res = await fetch(`/api/cart/${selectedId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({updatedQuantity})
    });
    if (res.ok) { 
        alert('Quantity Updated!');
    } else {
        const err = await res.json();
        alert(err.error);
    }
}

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
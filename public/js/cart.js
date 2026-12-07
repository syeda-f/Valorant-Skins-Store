let q = document.getElementById("quantity");
function increaseByOne() { q.value = parseInt(q.value) + 1; }
function decreaseByOne() { q.value = parseInt(q.value) - 1; }

async function loadCart() {
    const res = await fetch(`/api/cart/${id}`);
    if (!res.ok) {
        document.getElementById('details').textContent = 'Cart is Empty.';
        return;
    }
    const { cart_item, loggedIn } = await res.json();
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = cart_item.map(c => `
        <tr>
            <td> <img src="${c.imageOne}" style="width:100%" alt="${c.skinName}"> </td>
            <td> ${c.skinName} </td>
            <td> <span> ${c.radianites} <img src="/images/radianites.png" alt="Radianites" width="65" height="40"> </span> </td>
            <td> ${c.stock} </td>
            <td> 
                <button onClick="increaseByOne()"> + </button>
                ${c.quantity} 
                <button onClick="decreaseByOne()"> - </button>
            </td>
            <td> 
                <button type="button" id="deleteBtn"> Delete </button>
            </td>
        </tr>
`).join('');
}

loadCart()

// CREATE TABLE cart_item (
//    cartItemId INTEGER AUTO_INCREMENT PRIMARY KEY,
//    custId INTEGER NOT NULL,
//    skinId INTEGER NOT NULL,
//    quantity INTEGER NOT NULL DEFAULT 1,"
//    UNIQUE (custId, skinId),
//    FOREIGN KEY (custId) REFERENCES customer(custId) ON DELETE CASCADE,
//    FOREIGN KEY (skinId) REFERENCES skin(skinId) ON DELETE CASCADE
// );
//name radianites image stock quantity(with + -)
// subtotal 
// checkout
// // name radianites image stock quantity delete

document.addEventListener('DOMContentLoaded', async () => {
    const deleteBtn = document.getElementById('deleteBtn');
    deleteBtn.addEventListener('click', async () => {
        const selectedId = ${c.skinId};
        if (!confirm('Are you sure you want to delete this item?')) return;
        const res = await fetch(`/api/cart/${selectedId}`, { method: 'DELETE' });
        if (res.ok) {
            alert('Cart Item deleted successfully');
        }
    });
});
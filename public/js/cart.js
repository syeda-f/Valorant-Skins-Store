async function loadCart() {
    const res = await fetch(`/api/cart/${id}`);
    const {cart_item: c, loggedIn } = await res.json();
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = cart_item.map(c => `
        <tr>
            <h3>${c.skinName}</h3> &nbsp;&nbsp;&nbsp;&nbsp;
            <span> ${c.radianites} <img src="/images/radianites.png" alt="Radianites" width="65" height="40"> </span>
            <img src="${c.imageOne}" style="width:100%" alt="${c.skinName}"> <br>
            Stock: ${c.stock} <br>
            ${c.quantity}
                <a href="update.html">Edit</a>
                <a href="delete.html">Delete</a>
            </td>
        </tr>
`).join('');
}

loadCart()

// CREATE TABLE cart_item (
//    cartItemId INTEGER AUTO_INCREMENT PRIMARY KEY,
//    custId INTEGER NOT NULL,
//    skinId INTEGER NOT NULL,
//    quantity INTEGER NOT NULL DEFAULT 1,
//    UNIQUE (custId, skinId),
//    FOREIGN KEY (custId) REFERENCES customer(custId) ON DELETE CASCADE,
//    FOREIGN KEY (skinId) REFERENCES skin(skinId) ON DELETE CASCADE
// );
//name radianites image stock quantity(with + -)
// subtotal 
// checkout
// // name radianites image stock quantity delete
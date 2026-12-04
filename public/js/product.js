const id = window.location.pathname.split('/').pop();

async function viewSkin() {
    const res = await fetch(`/api/skins/${id}`);
    const {skin: s, review, looged_in} = await res.json();

    ///product/:id. images, description, price, stock, reviews, 
    // 'Add to Cart button ONLY if user is logged in. 
    // If not, redirect to /login with a flash message.

    document.getElementById('title').textContent = s.skinName

    document.getElementById('heading').textContent = `
    ${s.skinName}
    <span>
        ${s.radianites} <img src="images/radianites.png"  width="10" height="10" >
    </span>
    `;
    
    document.getElementById('details').innerHTML = `
    <div>
      ${s.imageOne ? `<img src="${s.imageOne}" alt="${s.skinName}" width="200" height="200">` : ''}
      ${s.imageTwo ? `<img src="${s.imageTwo}" alt="${s.skinName}" width="200" height="200">` : ''}
      ${s.imageThree ? `<img src="${s.imageThree}" alt="${s.skinName}" width="200" height="200">` : ''}
    </div>
    
    <p>${s.description}</p>
    <p><strong>Category:</strong> ${s.category}</p>
    <p><strong>Strong:</strong> ${s.weaponName}</p>
    <p><strong>Stock:</strong> ${s.stock > 0 ? s.stock : 'Out of Stock'}</p>
    <p><strong>Rating:</strong> ${s.rating}</p>
    
    ${s.stock <= 0
        ? `<p>Out of Stock</p>`
        : looged_in
            ? `<form action="/cart/add" method="POST">
                <input type="hidden" name="skinId" value="${s.skinId}">
                <label for="quantity">Quantity:</label>
                <input type="number" id="quantity" name="quantity" min="1" max="${s.stock}" value="1" required>
                <button type="submit">Add to Cart</button>
            </form>`
            : `<a href="/login?flash=Please log in to add items to your cart.">Log in</a> to add this item to your cart.`
        }

    <h2>Reviews</h2>
    <div>
        ${review.length > 0
            ? review.map(r => `<p><strong>${r.username}</strong>: ${r.reviewText} - ${r.rating} stars</p>`)
            : '<p>No reviews yet.</p>'
        }
    </div>
    `;

}
viewSkin();


h1: Doodle Buds Phantom         
2700 [radianites pic]

image1 image2 image3


'Looks hand-drawn, with coot scribbles and little doodle faces all over.'
stock: 40


const id = new URLSearchParams(window.location.search).get('id');
async function viewSkin() {
    const res = await fetch(`/api/skins/${id}`);
    const s = await res.json();

    ///product/:id. images, description, price, stock, reviews, 
    // 'Add to Cart button ONLY if user is logged in. 
    // If not, redirect to /login with a flash message.

    document.getElementById('details').innerHTML = `
    <p><strong>Skin ID:</strong> ${s.skinId}</p>
    <p><strong>Name:</strong> ${s.skinName}</p>
    <p><strong>Description:</strong> ${s.description}</p>
    <p><strong>Category:</strong> ${s.category}</p>
    <p><strong>Weapon Name:</strong> ${s.weaponName}</p>
    <p><strong>Radianites:</strong> ${s.radianites}</p>
    `;
    }
viewSkin();
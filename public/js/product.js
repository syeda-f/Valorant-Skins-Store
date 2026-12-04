const id = new URLSearchParams(window.location.search).get('id');

async function viewSkin() {
    const res = await fetch(`/api/skins/${id}`);
    const s = await res.json();

    const res2 = await fetch(`/api/skins/${id}`);
    const r = await res2.json(); 

    ///product/:id. images, description, price, stock, reviews, 
    // 'Add to Cart button ONLY if user is logged in. 
    // If not, redirect to /login with a flash message.

    document.getElementById('title').textContent = `
    ${s.skinName}
    `;

    document.getElementById('heading').textContent = `
    ${s.skinName}
    `;
    
    document.getElementById('details').innerHTML = `
    <p><strong> ${s.radianites} <img src="images/radianites.png"  width="10" height="10" ></p>
    <p><strong>Description:</strong> ${s.description}</p>
    <p><strong>Category:</strong> ${s.category}</p>
    <p><strong>Strong:</strong> ${s.weaponName}</p>

    `;
    }
viewSkin();


h1: Doodle Buds Phantom         
2700 [radianites pic]

image1 image2 image3


'Looks hand-drawn, with coot scribbles and little doodle faces all over.'
stock: 40


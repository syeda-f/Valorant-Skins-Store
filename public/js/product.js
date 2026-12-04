const id = window.location.pathname.split('/').filter(Boolean).pop();

// let slideIndex = 1;
// showSlides(slideIndex);
// function plusSlides(n) {
// showSlides(slideIndex += n);
// }
// function currentSlide(n) {
// showSlides(slideIndex = n);
// }
// function showSlides(n) {
    // let i;
// let slides = document.getElementsByClassName("mySlides");
// let dots = document.getElementsByClassName("demo");
// let captionText = document.getElementById("caption");
// if (n > slides.length) {slideIndex = 1}
// if (n < 1) {slideIndex = slides.length}
// for (i = 0; i < slides.length; i++) {
//     slides[i].style.display = "none";
// }
// for (i = 0; i < dots.length; i++) {
//     dots[i].className = dots[i].className.replace(" active", "");
// }
// slides[slideIndex-1].style.display = "block";
// dots[slideIndex-1].className += " active";
// captionText.innerHTML = dots[slideIndex-1].alt;
// }

async function viewSkin() {
    try{
    const res = await fetch(`/api/skins/${id}`);
    const {skin: s, review, looged_in} = await res.json();

    ///product/:id. images, description, price, stock, reviews, 
    // 'Add to Cart button ONLY if user is logged in. 
    // If not, redirect to /login with a flash message.

    document.getElementById('title').textContent = `${s.skinName}`;

    document.getElementById('heading').innerHTML = `
    <h1> ${s.skinName} </h1>
    <span>
        ${s.radianites} <img src="images/radianites.png"  width="10" height="10" >
    </span>
    `;

    //document.getElementById('style').innerHTML = `
    //     body { font-family: Arial; margin: 0; }
    //     * { box-sizing: border-box; }
    //     img { vertical-align: middle; }
    //     .container { position: relative; }
    //     .mySlides { display: none; }
    //     .cursor { cursor: pointer; }
    //     .prev, .next { cursor: pointer; position: absolute; top: 40%;
    //     width: auto; padding: 16px; margin-top: -50px; color: white;
    //     font-weight: bold; font-size: 20px; border-radius: 0 3px 3px 0;
    //     user-select: none; -webkit-user-select: none; }
    //     .next { right: 0; border-radius: 3px 0 0 3px; }
    //     .prev:hover, .next:hover { background-color: rgba(0, 0, 0, 0.8); }
    //     .numbertext { color: #f2f2f2; font-size: 12px; padding: 8px 12px;
    //     position: absolute; top: 0; }
    //     .caption-container { text-align: center; background-color: #222;
    //     padding: 2px 16px; color: white; }
    //     .row:after { content: ""; display: table; clear: both; }
    //     .column { float: left; width: 16.66%; } 
    //     .demo { opacity: 0.6; }
    //     .active, .demo:hover { opacity: 1; }
    // `;
    
    document.getElementById('details').innerHTML = `
    // <div class="container">
    // <div class="mySlides">
    // <div class="numbertext">1 / 3</div>
    ${s.imageOne ? `<img src="${s.imageOne}" alt="${s.skinName}" width="200" height="200">` : ''}
    // </div>
    // <div class="mySlides">
    // <div class="numbertext">2 / 3</div>
    ${s.imageTwo ? `<img src="${s.imageTwo}" alt="${s.skinName}" width="200" height="200">` : ''}
    // </div>
    // <div class="mySlides">
    // <div class="numbertext">3 / 6</div>
    ${s.imageThree ? `<img src="${s.imageThree}" alt="${s.skinName}" width="200" height="200">` : ''}
    // </div>
    // <a class="prev" onclick="plusSlides(-1)">❮</a>
    // <a class="next" onclick="plusSlides(1)">❯</a>
    // <div class="caption-container">
    // <p id="caption"></p>
    // </div>
    // <div class="row">
    // <div class="column">
    // ${s.imageOne ? `<img class="demo cursor" src="${s.imageOne}" alt="${s.skinName}" width="200" height="200" onclick="currentSlide(1)">` : ''}
    // </div>
    // <div class="column">
    // ${s.imageTwo ? `<img class="demo cursor" src="${s.imageTwo}" alt="${s.skinName}" width="200" height="200" onclick="currentSlide(2)">` : ''}
    // </div>
    // <div class="column">
    // ${s.imageThree ? `<img class="demo cursor" src="${s.imageThree}" alt="${s.skinName}" width="200" height="200" onclick="currentSlide(3)">` : ''}
    // </div>
    // </div>
    // </div>
    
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

    <h3>Reviews</h3>
    <div>
        ${review.length > 0
            ? review.map(r => `<p><strong>${r.custName}</strong>: ${r.comment} - ${r.stars} stars</p>`)
            : '<p>No reviews yet.</p>'
        }
    </div>
    `;
    }catch(e){
        console.log(e.message);
    }
}
viewSkin();


// h1: Doodle Buds Phantom         
// 2700 [radianites pic]

// image1 image2 image3


// 'Looks hand-drawn, with coot scribbles and little doodle faces all over.'
// stock: 40



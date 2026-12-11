//get the skin ID from the URL
const id = window.location.pathname.split('/').filter(Boolean).pop();

let slideIndex = 1; //initialize the slide index to 1
function plusSlides(n) { showSlides(slideIndex += n); } //function to change the slide by n (next or previous)
function currentSlide(n) { showSlides(slideIndex = n); } //function to set the current slide to n

//function to show the slide at index n
function showSlides(n) {
  const slides = document.getElementsByClassName('mySlides');
  const dots = document.getElementsByClassName('demo');
  const captionText = document.getElementById('caption');
  
  if (slides.length === 0) return;
  if (n > slides.length) slideIndex = 1; 
  //if n is less than 1, set slideIndex to the last slide
  if (n < 1) slideIndex = slides.length; 

  //hide all slides and remove the 'active' class from all dots
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }
  //remove the 'active' class from all dots
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(' active', '');
  }
  
  slides[slideIndex - 1].style.display = 'block';
  dots[slideIndex - 1].className += ' active';
  captionText.textContent = dots[slideIndex - 1].alt;
}

//function to fetch and display the skin details
async function viewSkin() {
  if (!id) {
    document.getElementById('details').textContent = 'No skin ID provided.';
    return;
  }

  try {
    const res = await fetch(`/api/skins/${id}`);
    if (!res.ok) {
      document.getElementById('details').textContent = 'Skin not found.';
      return;
    }
    //parse the JSON response 
    const { skin: s, reviews, loggedIn } = await res.json();

    document.title=s.skinName;

    //set the heading and details section with the skin information
    document.getElementById('heading').innerHTML = `
      ${s.skinName}
    `;

    document.getElementById('details').innerHTML = `
    <div class="div1">
      <div class="container">
        <div class="mySlides">
          <div class="numbertext">1 / 3</div>
          <img src="${s.imageOne}" style="width:100%" alt="${s.skinName} View 1">
        </div>

        <div class="mySlides">
          <div class="numbertext">2 / 3</div>
          <img src="${s.imageTwo}" style="width:100%" alt="${s.skinName} View 2">
        </div>

        <div class="mySlides">
          <div class="numbertext">3 / 3</div>
          <img src="${s.imageThree}" style="width:100%" alt="${s.skinName} View 3">
        </div>

        <a class="prev" onclick="plusSlides(-1)">&#10094;</a>
        <a class="next" onclick="plusSlides(1)">&#10095;</a>

        <div class="caption-container">
          <p id="caption"></p>
        </div>

        <div class="row">
          <div class="column">
            <img class="demo cursor" src="${s.imageOne}" style="width:100%" onclick="currentSlide(1)" alt="${s.skinName} - View 1">
          </div>
          <div class="column">
            <img class="demo cursor" src="${s.imageTwo}" style="width:100%" onclick="currentSlide(2)" alt="${s.skinName} - View 2">
          </div>
          <div class="column">
            <img class="demo cursor" src="${s.imageThree}" style="width:100%" onclick="currentSlide(3)" alt="${s.skinName} - View 3">
          </div>
        </div>
      </div>

      <div class="info">
      <span class="price" style="font-size: 40px; gap:5px;">${s.radianites}
        <img src="/images/radianites.png" alt="Radianites" width="34" height="34">
      </span>
      <br><br>
      <p>${s.description}</p>
      <br>
      <p>Category: ${s.category}
      &nbsp;&nbsp;|&nbsp;&nbsp;
      Stock: ${s.stock > 0 ? s.stock : 'Out of Stock'}
      &nbsp;&nbsp;|&nbsp;&nbsp;  
      Rating: ${s.rating}</p>

      ${s.stock <= 0 //if the skin is in stock, show the add to cart form if the user is logged in, otherwise show a login link
        ? ''
        : loggedIn
          ? `<form action="/cart/add" method="POST">
              <input type="hidden" name="skinId" value="${s.skinId}">
              <label for="quantity">Quantity:</label>
              <input class="class1" type="number" id="quantity" name="quantity" min="1" max="${s.stock}" value="1" required>
              <button class="class1" type="submit">Add to Cart</button>
            </form>`
          : `<a href="/login?flash=Please+log+in+to+add+items+to+your+cart.">Log in</a> to add this item to your cart.`
      }
      
      <br><br>
      <h2>Reviews</h2>
      <div>
        ${reviews.length > 0 //display the reviews if they exist, otherwise show a message indicating that there are no reviews yet
          ? reviews.map(r => `<p><strong>${r.custName}</strong>: ${r.comment} - ${'⭐'.repeat(r.stars)} </p>`).join('')
          : '<p>No reviews yet.</p>'
        }
      </div>
      <p><a href="/">Back to Home</a></p>
      </div>
    </div>
    <br><br><br><br><br>
    
    `;
    showSlides(slideIndex);
    
  } catch (err) {
    console.error(err);
    document.getElementById('details').textContent = 'Could not load skin details.';
  }
}

viewSkin();
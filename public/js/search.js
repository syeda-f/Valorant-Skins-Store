const headerSearchForm = document.getElementById('headerSearchForm');
const headerSearchInput = document.getElementById('headerSearchInput');
const inStockOnly = document.getElementById('inStockOnly');
const resultCount = document.getElementById('resultCount');
const cards = document.getElementsByClassName('skin-card');

//trim extra spaces before submitting the header search form
if (headerSearchForm && headerSearchInput) {
  headerSearchForm.addEventListener('submit', () => {
    headerSearchInput.value = headerSearchInput.value.trim();
  });
}

//filter visible cards when "In stock only" is toggled
if (inStockOnly && resultCount) {
  inStockOnly.addEventListener('change', () => {
    let visible = 0;

    for (let i = 0; i < cards.length; i++) {
      const stock = Number(cards[i].dataset.stock);
      if (inStockOnly.checked && stock <= 0) {
        cards[i].style.display = 'none';
      } else {
        cards[i].style.display = 'block';
        visible++;
      }
    }

    resultCount.textContent = `${visible} skin(s) found`;
  });
}
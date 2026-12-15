const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const cards = [...document.querySelectorAll(".card")];
const emptyMessage = document.getElementById("emptyMessage");
const categoryButtons = [...document.querySelectorAll(".category")];
let activeCategory = "";

function filterProviders() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;
  cards.forEach(card => {
    const matchesText = (card.dataset.name + " " + card.dataset.category + " " + card.textContent).toLowerCase().includes(query);
    const matchesCategory = !activeCategory || card.dataset.category === activeCategory;
    const show = matchesText && matchesCategory;
    card.hidden = !show;
    if (show) visibleCount++;
  });
  emptyMessage.hidden = visibleCount > 0;
}

searchButton.addEventListener("click", filterProviders);
searchInput.addEventListener("input", filterProviders);
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selected = button.dataset.category;
    activeCategory = activeCategory === selected ? "" : selected;
    categoryButtons.forEach(item => item.classList.toggle("active", item.dataset.category === activeCategory));
    filterProviders();
  });
});
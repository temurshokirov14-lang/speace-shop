const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cards = document.querySelectorAll(".card");

searchBtn.addEventListener("click", () => {
    const searchValue = searchInput.value.toLowerCase();

    cards.forEach(card => {
        const productName = card
            .querySelector(".product-name")
            .textContent
            .toLowerCase();

        if (productName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
let vogueBag = 0;
let vogueItems = [];

function addVogueCart(item) {
    vogueBag++;
    vogueItems.push(item);
    document.getElementById("vogue-cart-count").textContent = vogueBag;
    alert(`🌸 "${item}" added to your VogueVibe Bag!`);
}

function showVogueCart() {
    if (vogueBag === 0) alert("Your VogueVibe Bag is empty!");
    else alert(`🛍️ VogueVibe Bag (${vogueBag} items):\n• ` + vogueItems.join("\n• "));
}

function searchVogue() {
    const query = document.getElementById("vogueSearch").value.toLowerCase();
    document.querySelectorAll("#vogueProducts .header").forEach(card => {
        card.style.display = card.getAttribute("data-name").includes(query) ? "block" : "none";
    });
}

function filterVogue(category) {
    document.querySelectorAll("#vogueProducts .header").forEach(card => {
        const cats = card.getAttribute("data-cat");
        card.style.display = (category === "all" || cats.includes(category)) ? "block" : "none";
    });
}

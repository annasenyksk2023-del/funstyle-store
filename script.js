const products = [
    { id: 1, name: "Cool T-Shirt", price: 25, emoji: "👕" },
    { id: 2, name: "Funny Hoodie", price: 55, emoji: "🧥" },
    { id: 3, name: "Super Jeans", price: 45, emoji: "👖" },
    { id: 4, name: "Cute Dress", price: 60, emoji: "👗" },
    { id: 5, name: "Cool Caps", price: 15, emoji: "🧢" },
    { id: 6, name: "Magic Shoes", price: 80, emoji: "👟" }
];

let cartCount = 0;

function displayProducts() {
    const container = document.getElementById('products-container');

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <div class="product-emoji">${product.emoji}</div>
            <h3>${product.name}</h3>
            <span class="price">$${product.price}</span>
            <button class="add-to-cart" onclick="addToCart()">Grab it! 🚀</button>
        `;

        container.appendChild(card);
    });
}

function addToCart() {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;

    // Веселе повідомлення
    const messages = ["Great choice! 😍", "Added to your bag! 🛍️", "You'll look awesome! ✨"];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
}

window.onload = displayProducts;
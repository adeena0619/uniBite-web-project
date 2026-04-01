// Menu data

const menuData = {};

dbMenuItems.forEach(item => {
    if (!menuData[item.category]) {
        menuData[item.category] = [];
    }

    menuData[item.category].push({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        image: item.image,
        desc: item.description
    });
});

// Cart state
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Page elements
const menuItemsContainer = document.getElementById('menu-items');
const categoryBtns = document.querySelectorAll('.category-btn');
const cartCountEl = document.getElementById('cart-count');
const cartItemsCountEl = document.getElementById('cart-items-count');
const cartSubtotalEl = document.getElementById('cart-subtotal');

// Load menu view
document.addEventListener('DOMContentLoaded', () => {
    displayItems('Breakfast');
    updateCartUI();
});

// Category filters
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        displayItems(btn.dataset.category);
    });
});

// Render menu items
function displayItems(category) {
    const items = menuData[category] || [];
    menuItemsContainer.innerHTML = '';

    if (items.length === 0) {
        menuItemsContainer.innerHTML = '<p>No items found in this category.</p>';
        return;
    }

    items.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'menu-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p>${item.desc}</p>
            <p class="price">AED ${item.price}</p>
            <button class="add-btn" onclick="addToCart(${item.id})">Add to Cart</button>
        `;
        menuItemsContainer.appendChild(itemEl);
    });
}

// Add an item
function addToCart(itemId) {
    let itemData = null;

    for (let cat in menuData) {
        itemData = menuData[cat].find(item => item.id === itemId);
        if (itemData) break;
    }

    if (!itemData) return;

    const existing = cart.find(item => item.id === itemData.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: itemData.id,
            name: itemData.name,
            price: itemData.price,
            image: itemData.image,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

// Refresh cart summary
function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCountEl.textContent = count;
    cartItemsCountEl.textContent = count;
    cartSubtotalEl.textContent = subtotal;
}

// Cart state
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Page elements
const cartItemsContainer = document.getElementById('cart-items');
const subtotalEl = document.getElementById('subtotal');
const orderTypeEl = document.getElementById('order-type');

// Load cart view
document.addEventListener('DOMContentLoaded', () => {
    displayOrderType();
    displayCartItems();
    updateSubtotal();
});

// Show order type
function displayOrderType() {
    const orderType = localStorage.getItem('orderType') || 'Not selected';
    orderTypeEl.textContent = `Order Type: ${orderType}`;
}

// Render cart items
function displayCartItems() {
    cartItemsContainer.innerHTML = '';
    cart.forEach((item, index) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>AED ${item.price}</p>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="changeQuantity(${index}, -1)">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="changeQuantity(${index}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
        `;
        cartItemsContainer.appendChild(itemEl);
    });
}

// Change item quantity
function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
    updateSubtotal();
}

// Remove an item
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
    updateSubtotal();
}

// Refresh subtotal
function updateSubtotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    subtotalEl.textContent = subtotal;
}

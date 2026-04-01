// Checkout details

let cart = JSON.parse(localStorage.getItem('cart')) || [];

const orderDetailsEl = document.getElementById('order-details');
const orderTypeEl = document.getElementById('order-type');
const subtotalEl = document.getElementById('subtotal');
const checkoutForm = document.getElementById('checkout-form');

document.addEventListener('DOMContentLoaded', () => {
    displayOrderSummary();

    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const customerDetails = JSON.parse(localStorage.getItem('customerDetails'));

    if (loggedInUser) {
        document.getElementById('fullName').value = loggedInUser.name || '';
        document.getElementById('email').value = loggedInUser.email || '';
    } else if (customerDetails) {
        document.getElementById('fullName').value = customerDetails.fullName || '';
        document.getElementById('email').value = customerDetails.email || '';
        document.getElementById('phone').value = customerDetails.phone || '';
    }
});

function displayOrderSummary() {
    orderDetailsEl.innerHTML = '';
    cart.forEach(item => {
        const itemEl = document.createElement('p');
        itemEl.textContent = `${item.name} x ${item.quantity}`;
        orderDetailsEl.appendChild(itemEl);
    });

    const orderType = localStorage.getItem('orderType') || 'Not selected';
    orderTypeEl.textContent = `Order Type: ${orderType}`;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    subtotalEl.textContent = `Subtotal: AED ${subtotal}`;
}

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(checkoutForm);
    const customerDetails = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone')
    };

    localStorage.setItem('customerDetails', JSON.stringify(customerDetails));
    window.location.href = '/payment';
});

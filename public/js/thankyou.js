// Thank-you page details

const orderTypeEl = document.getElementById('order-type');
const paymentMethodEl = document.getElementById('payment-method');

document.addEventListener('DOMContentLoaded', () => {
    displayOrderInfo();
});

function displayOrderInfo() {
    const orderType = localStorage.getItem('orderType') || 'Not selected';
    const paymentMethod = localStorage.getItem('paymentMethod') || 'Not selected';
    const lastOrderId = localStorage.getItem('lastOrderId') || 'N/A';
    
    orderTypeEl.textContent = `Order Type: ${orderType}`;
    paymentMethodEl.textContent = `Payment Method: ${paymentMethod} | Order ID: ${lastOrderId}`;
}

function goToTrackOrder() {
    const lastOrderId = localStorage.getItem('lastOrderId');

    if (!lastOrderId) {
        alert('No order found to track.');
        return;
    }

    window.location.href = '/track';
}

function startNewOrder() {
    localStorage.removeItem('cart');
    localStorage.removeItem('orderType');
    localStorage.removeItem('customerDetails');
    localStorage.removeItem('paymentMethod');
    
    window.location.href = '/start';
}

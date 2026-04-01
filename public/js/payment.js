// Payment actions

const payCounterBtn = document.getElementById('pay-counter');
const payOnlineBtn = document.getElementById('pay-online');
const onlineForm = document.getElementById('online-form');
const cardForm = document.getElementById('card-form');

async function submitOrder(paymentMethod) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const orderType = localStorage.getItem('orderType') || 'Not selected';
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser')) || null;

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const orderData = {
        user_id: loggedInUser?.id || null,
        order_type: orderType,
        payment_method: paymentMethod,
        total_amount: totalAmount,
        items: cart
    };

    const response = await fetch('/place-order', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
    });

    const result = await response.json();

    if (result.success) {
        localStorage.setItem('paymentMethod', paymentMethod);
        localStorage.setItem('lastOrderId', result.orderId);
        window.location.href = '/thankyou';
    } else {
        alert(result.message || 'Failed to place order');
    }
}

payCounterBtn.addEventListener('click', async () => {
    await submitOrder('Pay at Counter');
});

payOnlineBtn.addEventListener('click', () => {
    onlineForm.style.display = 'block';
});

cardForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const cardName = document.getElementById('cardName').value.trim();
    const cardNumber = document.getElementById('cardNumber').value.trim();
    const expiry = document.getElementById('expiry').value.trim();
    const cvv = document.getElementById('cvv').value.trim();

    if (cardName === '' || cardNumber.length < 16 || expiry.length < 5 || cvv.length < 3) {
        alert('Please fill in all fields correctly.');
        return;
    }

    await submitOrder('Pay Online');
});

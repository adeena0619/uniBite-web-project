// Save the selected order type

function selectOrderType(type) {
    localStorage.setItem('orderType', type);
    window.location.href = '/menu';
}

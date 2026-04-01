const db = require('../config/db');

exports.createOrder = async (orderData) => {
  return db.execute(
    `INSERT INTO orders (user_id, order_type, payment_method, total_amount, status)
     VALUES (?, ?, ?, ?, ?)`,
    [
      orderData.user_id || null,
      orderData.order_type,
      orderData.payment_method,
      orderData.total_amount,
      'Pending'
    ]
  ); 
};

exports.createOrderItem = async (itemData) => {
  return db.execute(
    `INSERT INTO order_items (order_id, menu_item_id, quantity, price)
     VALUES (?, ?, ?, ?)`,
    [itemData.order_id, itemData.menu_item_id, itemData.quantity, itemData.price]
  );
};

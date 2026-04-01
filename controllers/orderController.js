const orderModel = require('../models/orderModel');
const db = require('../config/db');

exports.placeOrder = async (req, res) => {
  try {
    const { user_id, order_type, payment_method, total_amount, items } = req.body;

    if (!order_type || !payment_method || !total_amount) {
      return res.status(400).json({ success: false, message: 'Missing order details.' });
    }

    const [orderResult] = await orderModel.createOrder({
      user_id: user_id || null,
      order_type,
      payment_method,
      total_amount
    });

    const orderId = orderResult.insertId;

    if (Array.isArray(items) && items.length > 0) {
      for (const item of items) {
        await orderModel.createOrderItem({
          order_id: orderId,
          menu_item_id: item.id,
          quantity: item.quantity,
          price: item.price
        });
      }
    }

    return res.json({ success: true, orderId });
  } catch (err) {
    console.error('Place order error:', err);
    return res.status(500).json({ success: false, message: 'Failed to create order' });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const [results] = await db.execute(`
      SELECT o.id, o.total_amount, o.status, o.created_at, u.name
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      WHERE o.status <> 'Completed'
      ORDER BY o.created_at DESC
    `);

    return res.json(results);
  } catch (err) {
    console.error('Get all orders error:', err);
    return res.status(500).json({ success: false, message: 'Error fetching orders' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    if (!orderId || !status) {
      return res.status(400).json({ success: false, message: 'Order ID and status are required.' });
    }

    await db.execute('UPDATE orders SET status = ? WHERE id = ?', [status, orderId]);
    return res.json({ success: true });
  } catch (err) {
    console.error('Update order status error:', err);
    return res.status(500).json({ success: false, message: 'Update failed' });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const [results] = await db.execute(
      'SELECT id, total_amount, status, created_at FROM orders WHERE id = ?',
      [id]
    );

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    return res.json(results[0]);
  } catch (err) {
    console.error('Get order by ID error:', err);
    return res.status(500).json({ success: false, message: 'Error fetching order' });
  }
};

const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { isAdmin } = require('../middleware/authMiddleware');

router.get('/admin/orders', isAdmin, orderController.getAllOrders);
router.post('/admin/update-status', isAdmin, orderController.updateOrderStatus);
router.get('/order/:id', orderController.getOrderById);

module.exports = router;

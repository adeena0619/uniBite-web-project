const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');
const orderController = require('../controllers/orderController');

router.get('/', pageController.homePage);
router.get('/register', pageController.registerPage);
router.get('/login', pageController.loginPage);
router.get('/start', pageController.startPage);
router.get('/order-type', pageController.orderTypePage);
router.get('/menu', pageController.menuPage);
router.get('/cart', pageController.cartPage);
router.get('/checkout', pageController.checkoutPage);
router.get('/payment', pageController.paymentPage);
router.get('/thankyou', pageController.thankyouPage);
router.get('/admin', (req, res) => res.render('admin'));
router.get('/track', (req, res) => res.render('track'));
router.post('/place-order', orderController.placeOrder);

module.exports = router;

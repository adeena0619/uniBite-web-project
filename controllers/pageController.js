const menuModel = require('../models/menuModel');

exports.homePage = (req, res) => {
  res.render('index');
};

exports.registerPage = (req, res) => {
  res.render('register');
};

exports.loginPage = (req, res) => {
  res.render('login');
};

exports.startPage = (req, res) => {
  res.render('start');
};

exports.orderTypePage = (req, res) => {
  res.render('order-type');
};

exports.menuPage = async (req, res) => {
  try {
    const menuItems = await menuModel.getAllMenuItems();
    res.render('menu', { menuItems });
  } catch (err) {
    console.error('Menu page error:', err);
    res.status(500).send('Error fetching menu items');
  }
};

exports.cartPage = (req, res) => {
  res.render('cart');
};

exports.checkoutPage = (req, res) => {
  res.render('checkout');
};

exports.paymentPage = (req, res) => {
  res.render('payment');
};

exports.thankyouPage = (req, res) => {
  res.render('thankyou');
};

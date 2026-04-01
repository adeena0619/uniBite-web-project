const db = require('../config/db');

exports.getAllMenuItems = async () => {
  const [rows] = await db.execute('SELECT * FROM menu_items');
  return rows;
};

const db = require('../config/db');

exports.createUser = async (name, email, password, role = 'customer') => {
  return db.execute(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name, email, password, role]
  );
};

exports.findUserByEmail = async (email) => {
  return db.execute('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
};

exports.updateUserRoleByEmail = async (email, role) => {
  return db.execute('UPDATE users SET role = ? WHERE email = ?', [role, email]);
};

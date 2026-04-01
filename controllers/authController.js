const bcrypt = require('bcrypt');
const userModel = require('../models/userModel');
const { isAdminEmail } = require('../config/admin');

function normalizeUser(user) {
  return {
    id: user.id || null,
    name: user.name || 'User',
    email: user.email,
    role: String(user.role || 'customer').toLowerCase()
  };
}

function getRoleForEmail(email) {
  return isAdminEmail(email) ? 'admin' : 'customer';
}

exports.register = async (req, res) => {
  const { fullName, email, password, confirmPassword } = req.body;

  if (!fullName || !email || !password || !confirmPassword) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const cleanEmail = String(email).trim().toLowerCase();

  if (!cleanEmail.includes('@')) {
    return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ success: false, message: 'Passwords do not match.' });
  }

  try {
    const [existingUsers] = await userModel.findUserByEmail(cleanEmail);

    if (existingUsers.length > 0) {
      return res.status(409).json({ success: false, message: 'Email already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const role = getRoleForEmail(cleanEmail);
    const [result] = await userModel.createUser(fullName.trim(), cleanEmail, hashedPassword, role);

    return res.status(201).json({
      success: true,
      message: role === 'admin' ? 'Admin account created successfully.' : 'Registration successful.',
      userId: result.insertId,
      role
    });
  } catch (err) {
    console.error('Registration error:', err);
    return res.status(500).json({
      success: false,
      message: err.code === 'ER_DUP_ENTRY' ? 'Email already registered.' : 'Registration failed.'
    });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  const cleanEmail = String(email).trim().toLowerCase();

  try {
    const [results] = await userModel.findUserByEmail(cleanEmail);

    if (results.length === 0) {
      return res.status(401).json({ success: false, message: 'User not found.' });
    }

    const dbUser = results[0];
    const isMatch = await bcrypt.compare(password, dbUser.password);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid password.' });
    }

    const expectedRole = getRoleForEmail(cleanEmail);
    if (String(dbUser.role || '').toLowerCase() !== expectedRole) {
      await userModel.updateUserRoleByEmail(cleanEmail, expectedRole);
      dbUser.role = expectedRole;
    }

    const user = normalizeUser(dbUser);

    return res.json({
      success: true,
      message: 'Login successful.',
      user
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, message: 'Login failed.' });
  }
};

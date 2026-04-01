exports.isAdmin = (req, res, next) => {
  try {
    const userHeader = req.headers.user;
    const user = userHeader ? JSON.parse(userHeader) : null;

    if (!user || String(user.role || '').toLowerCase() !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: 'Invalid user data' });
  }
};

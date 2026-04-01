const configured = (process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || 'admin@unibite.com')
  .split(',')
  .map(email => email.trim().toLowerCase())
  .filter(Boolean);

exports.adminEmails = configured;
exports.isAdminEmail = (email = '') => configured.includes(String(email).trim().toLowerCase());

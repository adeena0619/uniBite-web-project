const db = require('./config/db');
const express = require('express');
const path = require('path');

const app = express();

// Template setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// App middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static assets
app.use(express.static(path.join(__dirname, 'public')));

// Route handlers
const pageRoutes = require('./routes/pageRoutes');
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');

app.use('/', pageRoutes);
app.use('/api/auth', authRoutes);
app.use('/api', orderRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

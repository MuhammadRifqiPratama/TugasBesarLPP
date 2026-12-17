const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const { sequelize } = require('./models');
const playerRoutes = require('./routes/playerRoutes');
const simRoutes = require('./routes/simRoutes');

const app = express();
const PORT = 3000;

// Pengaturan EJS & Template Inheritance (layout.ejs)
app.set('view engine', 'ejs');
app.use(expressLayouts);
app.set('layout', 'layout');

// Middleware wajib agar req.body dari form HTML bisa terbaca
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Gunakan Routes
app.use('/', playerRoutes);
app.use('/simulation', simRoutes);
app.use('/simulasi', require('./routes/simRoutes'));

async function startServer() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('✅ Database & Tabel siap!');

    app.listen(PORT, () => {
      console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

startServer();
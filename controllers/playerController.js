const { Player, SimulationLog } = require('../models');

// 1. READ: Menampilkan halaman utama berisi daftar Player & Leaderboard
exports.getHomePage = async (req, res) => {
  try {
    // Mengambil semua player beserta riwayat simulasinya (Relasi One-to-Many)
    const players = await Player.findAll({
      include: SimulationLog,
      order: [['createdAt', 'DESC']]
    });

    // Mengambil 5 skor tertinggi untuk Leaderboard
    const leaderboard = await SimulationLog.findAll({
      include: Player,
      order: [['skor_efisiensi', 'DESC']],
      limit: 5
    });

    res.render('home', { 
      title: 'Lobby Utama - JobShop Arena',
      players, 
      leaderboard 
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Terjadi kesalahan saat memuat data halaman utama.');
  }
};

// 2. CREATE: Menambah profil manajer baru
exports.createPlayer = async (req, res) => {
  try {
    const { nama_manajer, departemen } = req.body;
    await Player.create({
      nama_manajer,
      departemen,
      level_tier: 'Junior Planner'
    });
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.status(500).send('Gagal menambahkan profil manajer.');
  }
};

// 3. UPDATE: Mengubah nama atau departemen manajer
exports.updatePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_manajer, departemen } = req.body;
    await Player.update(
      { nama_manajer, departemen },
      { where: { id } }
    );
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.status(500).send('Gagal memperbarui data manajer.');
  }
};

// 4. DELETE: Menghapus profil manajer
exports.deletePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    await Player.destroy({
      where: { id }
    });
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.status(500).send('Gagal menghapus profil manajer.');
  }
};
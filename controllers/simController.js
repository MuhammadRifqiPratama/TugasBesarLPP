const fs = require('fs/promises');
const path = require('path');
const { Player, SimulationLog } = require('../models');
const JobOrder = require('../classes/JobOrder');
const MesinProduksi = require('../classes/MesinProduksi');
const aiAdvisor = require('../services/aiAdvisor');

const FILE_SKENARIO = path.join(__dirname, '..', 'data', 'skenario.json');

async function bacaSkenario() {
  return JSON.parse(await fs.readFile(FILE_SKENARIO, 'utf-8'));
}

function buatMesin(skenario) {
  const mesin = new MesinProduksi(skenario.mesin);
  skenario.jobs.forEach((data) => mesin.tambahJob(new JobOrder(data)));
  return mesin;
}

/** Gelar berdasarkan skor 0-100. */
function tentukanBadge(skor) {
  if (skor >= 95) return 'Master Scheduler';
  if (skor >= 80) return 'Senior Planner';
  return 'Junior Planner';
}

/** Terima "j2, j1, j3" atau ['J2','J1','J3']. */
function bacaUrutan(input) {
  const daftar = Array.isArray(input) ? input : String(input || '').split(/[\s,;>-]+/);
  return daftar.map((s) => String(s).trim().toUpperCase()).filter(Boolean);
}

async function renderForm(res, { skenarioId, playerId, error = null, status = 200 }) {
  const [daftarSkenario, players] = await Promise.all([
    bacaSkenario(),
    Player.findAll({ order: [['nama_manajer', 'ASC']] }),
  ]);
  const skenario = daftarSkenario.find((s) => s.id === skenarioId) || daftarSkenario[0];
  res.status(status).render('simulation', {
    title: 'Simulasi', daftarSkenario, skenario, players, playerId, error,
  });
}

// GET /simulasi?skenarioId=mudah&playerId=1
exports.tampilForm = async (req, res, next) => {
  try {
    await renderForm(res, req.query);
  } catch (err) {
    next(err);
  }
};

// POST /simulasi
exports.jalankan = async (req, res, next) => {
  try {
    const { playerId, skenarioId, urutan } = req.body;
    const skenario = (await bacaSkenario()).find((s) => s.id === skenarioId);
    if (!skenario) return res.status(404).send('Skenario tidak ditemukan');

    const player = await Player.findByPk(playerId);
    if (!player) {
      return await renderForm(res, { skenarioId, error: 'Pilih player terlebih dahulu', status: 400 });
    }

    const mesin = buatMesin(skenario);
    let urutanJob;
    try {
      urutanJob = mesin.susunUrutan(bacaUrutan(urutan));
    } catch (err) {
      return await renderForm(res, { skenarioId, playerId, error: err.message, status: 400 });
    }

    const pemain = mesin.simulasikan(urutanJob);
    const spt = mesin.simulasikan(mesin.urutanSPT());
    const edd = mesin.simulasikan(mesin.urutanEDD());
    const skor = MesinProduksi.hitungSkor(pemain.metrik, spt.metrik);
    const advisor = aiAdvisor.analisis({ pemain, spt, edd });

    const badge = tentukanBadge(skor);

    await SimulationLog.create({
      playerId: player.id,
      skenario: skenario.nama,
      mean_flow_pemain: pemain.metrik.meanFlowTime,
      mean_flow_optimal: spt.metrik.meanFlowTime,
      skor_efisiensi: skor,
      badge_diraih: badge,
    });

    res.render('results', {
      title: 'Hasil Simulasi', playerId, skenarioId, pemain, spt, edd, skor, badge, advisor,
    });
  } catch (err) {
    next(err);
  }
};

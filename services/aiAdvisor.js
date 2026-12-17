/**
 * AI Advisor sederhana berbasis aturan (rule-based / expert system).
 * Tidak memakai API eksternal: setiap saran berasal dari aturan IF-THEN.
 */

/** Job yang paling banyak "menahan" antrian = waktuProses x jumlah job di belakangnya. */
function cariBottleneck(jadwal) {
  const n = jadwal.length;
  return jadwal
    .map((j) => ({
      id: j.id,
      nama: j.nama,
      posisi: j.posisi,
      waktuProses: j.waktuProses,
      bebanTunggu: j.waktuProses * (n - j.posisi),
    }))
    .reduce((maks, j) => (j.bebanTunggu > maks.bebanTunggu ? j : maks));
}

/**
 * Cari pasangan bersebelahan yang paling merugikan (job panjang di depan job pendek).
 * Menukarnya mengurangi total flow time tepat sebesar selisih waktu prosesnya.
 */
function cariTukarTerbaik(jadwal) {
  let terbaik = null;
  for (let i = 0; i < jadwal.length - 1; i++) {
    const hemat = jadwal[i].waktuProses - jadwal[i + 1].waktuProses;
    if (hemat > 0 && (!terbaik || hemat > terbaik.hemat)) {
      terbaik = { depan: jadwal[i], belakang: jadwal[i + 1], hemat };
    }
  }
  return terbaik;
}

function analisis({ pemain, spt, edd }) {
  const saran = [];
  const selisih = pemain.metrik.totalFlowTime - spt.metrik.totalFlowTime;
  const bottleneck = cariBottleneck(pemain.jadwal);
  const tukar = cariTukarTerbaik(pemain.jadwal);

  // Aturan 1: efisiensi flow time
  let level;
  if (selisih === 0) {
    level = 'optimal';
    saran.push('Mean flow time Anda sudah minimum, setara dengan SPT.');
  } else {
    const persen = Math.round((selisih / spt.metrik.totalFlowTime) * 100);
    level = persen <= 10 ? 'baik' : 'perlu-perbaikan';
    saran.push(`Mean flow time Anda ${pemain.metrik.meanFlowTime} jam, sedangkan SPT ${spt.metrik.meanFlowTime} jam.`);
  }

  // Aturan 2: bottleneck dan langkah perbaikan
  if (tukar) {
    saran.push(`Tukar ${tukar.depan.id} dengan ${tukar.belakang.id}: total flow time berkurang ${tukar.hemat} jam.`);
    if (bottleneck.bebanTunggu > 0) {
      saran.push(`Bottleneck: ${bottleneck.id} (${bottleneck.waktuProses} jam) di posisi ${bottleneck.posisi} membuat job di belakangnya menunggu total ${bottleneck.bebanTunggu} job-jam.`);
    }
  }

  // Aturan 3: keterlambatan
  const telat = pemain.jadwal.filter((j) => j.tardiness > 0);
  if (telat.length === 0) {
    saran.push('Semua job selesai tepat waktu.');
  } else {
    const terparah = telat.reduce((a, b) => (b.tardiness > a.tardiness ? b : a));
    saran.push(`${telat.length} job terlambat. Terparah: ${terparah.id}, telat ${terparah.tardiness} jam.`);
  }

  // Aturan 4: trade-off SPT vs EDD
  if (edd.metrik.maxTardiness < spt.metrik.maxTardiness) {
    saran.push(`Catatan: SPT tidak menjamin keterlambatan minimum. Urutan EDD (${edd.urutan.join(' - ')}) menekan keterlambatan maksimum menjadi ${edd.metrik.maxTardiness} jam (SPT: ${spt.metrik.maxTardiness} jam), dengan mean flow time ${edd.metrik.meanFlowTime} jam.`);
  }

  return { level, bottleneck: tukar ? bottleneck : null, saran };
}

module.exports = { analisis, cariBottleneck, cariTukarTerbaik };

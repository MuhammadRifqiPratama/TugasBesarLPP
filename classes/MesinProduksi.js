const EntitasProduksi = require('./EntitasProduksi');
const JobOrder = require('./JobOrder');

const bulatkan = (n) => Math.round(n * 100) / 100;

/**
 * Child class 2: satu mesin tunggal beserta antrian job-nya.
 * Asumsi: semua job tersedia di jam ke-0, tanpa setup time, tanpa preemption.
 */
class MesinProduksi extends EntitasProduksi {
  #antrian = [];

  constructor({ id, nama }) {
    super(id, nama);
  }

  get antrian() { return [...this.#antrian]; } // salinan, agar tidak diubah dari luar

  tambahJob(job) {
    if (!(job instanceof JobOrder)) throw new TypeError('Antrian hanya menerima JobOrder');
    if (this.#antrian.some((j) => j.id === job.id)) throw new Error(`Job ${job.id} duplikat`);
    this.#antrian.push(job);
    return this;
  }

  /** SPT: waktu proses terpendek dulu. Seri: due date lebih awal, lalu ID. */
  urutanSPT() {
    return this.antrian.sort((a, b) =>
      a.waktuProses - b.waktuProses || a.dueDate - b.dueDate || a.id.localeCompare(b.id));
  }

  /** EDD (Earliest Due Date), dipakai sebagai pembanding untuk keterlambatan. */
  urutanEDD() {
    return this.antrian.sort((a, b) =>
      a.dueDate - b.dueDate || a.waktuProses - b.waktuProses || a.id.localeCompare(b.id));
  }

  /** Ubah ['J2','J1',...] dari pemain menjadi objek job, sekaligus validasi. */
  susunUrutan(daftarId) {
    const peta = new Map(this.#antrian.map((j) => [j.id, j]));
    if (!Array.isArray(daftarId) || daftarId.length !== peta.size) {
      throw new Error(`Urutan harus berisi tepat ${peta.size} job`);
    }
    if (new Set(daftarId).size !== daftarId.length) {
      throw new Error('Satu job tidak boleh dimasukkan dua kali');
    }
    return daftarId.map((id) => {
      if (!peta.has(id)) throw new Error(`Job "${id}" tidak ada di skenario`);
      return peta.get(id);
    });
  }

  /** Simulasikan sebuah urutan: jadwal per job dan metrik performanya. */
  simulasikan(urutan) {
    if (urutan.length === 0) throw new Error('Tidak ada job untuk dijadwalkan');
    let jam = 0;
    const jadwal = urutan.map((job, i) => {
      const mulai = jam;
      jam += job.waktuProses;
      return {
        posisi: i + 1,
        id: job.id,
        nama: job.nama,
        waktuProses: job.waktuProses,
        dueDate: job.dueDate,
        mulai,
        selesai: jam,
        tardiness: job.hitungTardiness(jam),
      };
    });

    const n = jadwal.length;
    const totalFlow = jadwal.reduce((t, j) => t + j.selesai, 0);
    const totalTardiness = jadwal.reduce((t, j) => t + j.tardiness, 0);

    return {
      urutan: jadwal.map((j) => j.id),
      jadwal,
      metrik: {
        makespan: jam,
        totalFlowTime: totalFlow,
        meanFlowTime: bulatkan(totalFlow / n),
        totalTardiness,
        meanTardiness: bulatkan(totalTardiness / n),
        maxTardiness: Math.max(...jadwal.map((j) => j.tardiness)),
        jumlahTerlambat: jadwal.filter((j) => j.tardiness > 0).length,
      },
    };
  }

  /**
   * Skor 0-100: 70 poin mean flow time, 30 poin tardiness.
   * SPT dipakai sebagai acuan.
   */
  static hitungSkor(pemain, spt) {
    const poinFlow = 70 * (spt.totalFlowTime / pemain.totalFlowTime);
    const poinTardy = 30 * Math.min(1, (spt.totalTardiness + 1) / (pemain.totalTardiness + 1));
    return Math.round(poinFlow + poinTardy);
  }

  getInfo() {
    return `Mesin ${super.getInfo()} - ${this.#antrian.length} job dalam antrian`;
  }
}

module.exports = MesinProduksi;

const EntitasProduksi = require('./EntitasProduksi');

/** Child class 1: satu pesanan yang harus dikerjakan mesin. */
class JobOrder extends EntitasProduksi {
  constructor({ id, nama, waktuProses, dueDate }) {
    super(id, nama);
    if (!Number.isFinite(waktuProses) || waktuProses <= 0) {
      throw new Error(`waktuProses job ${id} harus angka > 0`);
    }
    if (!Number.isFinite(dueDate) || dueDate < 0) {
      throw new Error(`dueDate job ${id} harus angka >= 0`);
    }
    this.waktuProses = waktuProses;
    this.dueDate = dueDate;
  }

  /** Keterlambatan = max(0, waktu selesai - due date). */
  hitungTardiness(waktuSelesai) {
    return Math.max(0, waktuSelesai - this.dueDate);
  }

  getInfo() {
    return `${super.getInfo()} - proses ${this.waktuProses} jam, due jam ke-${this.dueDate}`;
  }
}

module.exports = JobOrder;

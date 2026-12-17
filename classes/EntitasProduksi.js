/**
 * Parent class untuk semua objek di lantai produksi.
 * Berisi identitas umum yang diwariskan ke JobOrder dan MesinProduksi.
 */
class EntitasProduksi {
  #id; // private field (enkapsulasi)
  #nama;

  constructor(id, nama) {
    if (new.target === EntitasProduksi) {
      throw new TypeError('EntitasProduksi tidak boleh dibuat langsung, gunakan child class');
    }
    if (!id || !nama) throw new Error('id dan nama wajib diisi');
    this.#id = String(id);
    this.#nama = String(nama);
  }

  get id() { return this.#id; }
  get nama() { return this.#nama; }

  /** Di-override oleh child class (polymorphism). */
  getInfo() {
    return `[${this.id}] ${this.nama}`;
  }
}

module.exports = EntitasProduksi;

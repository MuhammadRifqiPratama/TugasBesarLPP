# 🏭 JobShop Arena: Simulasi Penjadwalan Produksi Berbasis Algoritma SPT

Aplikasi web berbasis Node.js untuk mensimulasikan penjadwalan mesin produksi (*Job Shop Scheduling*) menggunakan algoritma **Shortest Processing Time (SPT)**. Dibuat sebagai Proyek Besar Mata Kuliah Logika Pemrograman.

---

## 👥 Anggota Kelompok
1. **Muhammad Rifqi Pratama** (2610312048) – *Database Sequelize & Backend CRUD*
2. **Frederick Clarence** (2610312053) – *OOP Engine & Algoritma Matematis SPT*
3. **Ibrahim Ridzky Utomo** (2610312066) – *Frontend EJS & Dokumentasi*

---

## ✨ Fitur Utama & Pemenuhan Kriteria
- **Arsitektur OOP & Inheritance:** Implementasi class `EntitasProduksi` yang diturunkan menjadi `JobOrder` dan `MesinProduksi`.
- **Algoritma Matematis (CPMK-1):** Perhitungan *Completion Time* ($C_i$), *Mean Flow Time* ($\bar{F}$), *Tardiness* ($T_i$), dan optimasi urutan *Shortest Processing Time* (SPT).
- **Database Relasional (Sequelize):** Relasi *One-to-Many* antara tabel `Players` (CRUD lengkap) dan `SimulationLogs`.
- **Asynchronous Workflow:** Penggunaan `async/await` pada query database Sequelize dan pembacaan file skenario (`fs.promises`).
- **Frontend EJS:** Menggunakan `layout.ejs` (*template inheritance*) dengan 3 halaman utama (*Home*, *Simulation*, dan *Results*).

---

## 🛠️ Teknologi yang Digunakan
- **Runtime:** Node.js
- **Framework:** Express.js
- **Template Engine:** EJS (`express-ejs-layouts`)
- **ORM & Database:** Sequelize & SQLite3
- **Styling:** Bootstrap 5 (CDN)

---

## 🚀 Cara Instalasi dan Menjalankan Aplikasi

Ikuti langkah-langkah berikut untuk menjalankan proyek di komputer lokal:

### 1. Prasyarat
Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) (versi 18 atau lebih baru) dan Git.

### 2. Clone Repositori
```bash
git clone [https://github.com/username-anda/jobshop-arena-spt.git](https://github.com/username-anda/jobshop-arena-spt.git)
cd jobshop-arena-spt

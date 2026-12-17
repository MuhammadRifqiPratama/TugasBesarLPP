# JobShop Arena - Bagian Anggota 2

## Cara memasang
Salin folder `classes`, `services`, `controllers`, `routes`, `data`, `tests`, `docs` ke proyek.
Tes logika (tanpa install library): `node --test tests/*.test.js`

## Class diagram
```mermaid
classDiagram
  class EntitasProduksi {
    -id
    -nama
    +getInfo()
  }
  class JobOrder {
    +waktuProses
    +dueDate
    +hitungTardiness(waktuSelesai)
    +getInfo()
  }
  class MesinProduksi {
    -antrian
    +tambahJob(job)
    +susunUrutan(daftarId)
    +urutanSPT()
    +urutanEDD()
    +simulasikan(urutan)
    +hitungSkor(pemain, spt)$
    +getInfo()
  }
  EntitasProduksi <|-- JobOrder
  EntitasProduksi <|-- MesinProduksi
  MesinProduksi "1" o-- "*" JobOrder
```
Konsep OOP: inheritance (`extends`, `super`), enkapsulasi (`#id`, `#antrian`), polymorphism (`getInfo()` di-override).

## Rumus
- Completion time C = waktu selesai tiap job
- Mean flow time = jumlah C / n
- Tardiness = max(0, C - due date)
- Skor = 70 x (flow SPT / flow pemain) + 30 x min(1, (tardiness SPT + 1) / (tardiness pemain + 1))

## Contoh hitungan manual (skenario mudah, urutan SPT)
| Job | Proses | Due | Selesai | Tardiness |
|-----|--------|-----|---------|-----------|
| J2 | 2 | 6 | 2 | 0 |
| J4 | 3 | 15 | 5 | 0 |
| J3 | 4 | 12 | 9 | 0 |
| J1 | 6 | 8 | 15 | 7 |

Mean flow time = (2+5+9+15)/4 = 7,75 jam. Total tardiness = 7 jam.

## Batasan yang perlu ditulis di laporan
- Satu mesin per skenario, semua job tersedia di jam ke-0, tanpa setup time.
- SPT optimal untuk mean flow time, TIDAK untuk tardiness. Di skenario mudah, EDD menghasilkan
  total tardiness 0 (SPT: 7), dengan mean flow time 9,25 (SPT: 7,75).

## Kesepakatan dengan Anggota 1 (models)
`require('../models')` harus mengekspor `Player` dan `SimulationLog`.

| Model | Field |
|-------|-------|
| Player | username (STRING, unique, not null) |
| SimulationLog | playerId, skenarioId (STRING), urutan (STRING), meanFlowTime (FLOAT), meanTardiness (FLOAT), skor (INTEGER) |

```js
Player.hasMany(SimulationLog, { foreignKey: 'playerId', as: 'logs', onDelete: 'CASCADE' });
SimulationLog.belongsTo(Player, { foreignKey: 'playerId' });
```
Di `app.js`:
```js
app.use(express.urlencoded({ extended: true }));
app.use('/', require('./routes/playerRoutes'));
app.use('/simulasi', require('./routes/simRoutes'));
```

## Kesepakatan dengan Anggota 3 (views)
| View | Variabel |
|------|----------|
| home.ejs | title, players, leaderboard [{id, username, skorTerbaik, jumlahMain}], error |
| simulation.ejs | title, daftarSkenario, skenario, players, playerId, error |
| results.ejs | title, player, skenario, pemain, spt, edd, skor, advisor {level, bottleneck, saran[]} |

`pemain`, `spt`, `edd` berisi `urutan`, `jadwal[]` (posisi, id, nama, waktuProses, dueDate, mulai, selesai, tardiness)
dan `metrik` (makespan, totalFlowTime, meanFlowTime, totalTardiness, meanTardiness, maxTardiness, jumlahTerlambat).

Form:
- Tambah player: `POST /players` (field `username`)
- Ubah: `POST /players/:id/update` (field `username`)
- Hapus: `POST /players/:id/delete`
- Ganti skenario: `GET /simulasi?skenarioId=sedang`
- Jalankan: `POST /simulasi` (field `playerId`, `skenarioId`, `urutan`, contoh `J2,J4,J3,J1`)

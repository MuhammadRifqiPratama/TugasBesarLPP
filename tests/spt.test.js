const test = require('node:test');
const assert = require('node:assert');
const skenario = require('../data/skenario.json');
const JobOrder = require('../classes/JobOrder');
const MesinProduksi = require('../classes/MesinProduksi');
const { analisis } = require('../services/aiAdvisor');

const buat = (s) => {
  const m = new MesinProduksi(s.mesin);
  s.jobs.forEach((j) => m.tambahJob(new JobOrder(j)));
  return m;
};

test('skenario mudah: hitungan SPT benar', () => {
  const m = buat(skenario[0]);
  const spt = m.simulasikan(m.urutanSPT());
  assert.deepStrictEqual(spt.urutan, ['J2', 'J4', 'J3', 'J1']);
  assert.strictEqual(spt.metrik.meanFlowTime, 7.75); // (2+5+9+15)/4
  assert.strictEqual(spt.metrik.totalTardiness, 7);  // hanya J1: 15-8
});

test('SPT minimum dibanding semua permutasi', () => {
  const permutasi = (a) => (a.length <= 1 ? [a]
    : a.flatMap((x, i) => permutasi([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
  for (const s of skenario) {
    const m = buat(s);
    const min = Math.min(...permutasi(m.antrian).map((u) => m.simulasikan(u).metrik.totalFlowTime));
    assert.strictEqual(m.simulasikan(m.urutanSPT()).metrik.totalFlowTime, min);
  }
});

test('urutan tidak valid ditolak', () => {
  const m = buat(skenario[0]);
  assert.throws(() => m.susunUrutan(['J1', 'J1', 'J2', 'J3']));
  assert.throws(() => m.susunUrutan(['J1', 'J2']));
  assert.throws(() => m.susunUrutan(['J1', 'J2', 'J3', 'J9']));
});

test('AI advisor: saran tukar sesuai dengan hitungan', () => {
  const m = buat(skenario[0]);
  const pemain = m.simulasikan(m.susunUrutan(['J1', 'J2', 'J3', 'J4']));
  const spt = m.simulasikan(m.urutanSPT());
  const hasil = analisis({ pemain, spt, edd: m.simulasikan(m.urutanEDD()) });
  assert.ok(hasil.saran.some((s) => s.includes('Tukar J1 dengan J2') && s.includes('4 jam')));
  assert.strictEqual(hasil.bottleneck.id, 'J1');
});

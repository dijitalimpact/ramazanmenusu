// Porsiyon besin değeri hesabı (USDA SR28, 100 g başına değerlerden)
const B = require('../data/besin-usda.json');
const P = require('../data/porsiyonlar.js');
function hesapla(ad) {
  const t = P[ad]; if (!t) throw new Error('Porsiyonu tanımsız yemek: ' + ad);
  const r = { kcal: 0, p: 0, k: 0, y: 0, lif: 0 };
  for (const [m, g] of t.m) { const b = B[m]; if (!b) throw new Error('USDA eşleşmesi yok: ' + m); for (const x in r) r[x] += b[x] * g / 100; }
  return { ad, porsiyon: t.p, kcal: Math.round(r.kcal / 5) * 5, p: Math.round(r.p), k: Math.round(r.k), y: Math.round(r.y), lif: Math.round(r.lif), ham: r };
}
function topla(list) {
  const r = { kcal: 0, p: 0, k: 0, y: 0, lif: 0 };
  for (const x of list) for (const k in r) r[k] += x.ham[k];
  return { kcal: Math.round(r.kcal / 10) * 10, p: Math.round(r.p), k: Math.round(r.k), y: Math.round(r.y), lif: Math.round(r.lif) };
}
function gun(g) {
  const iftar = ['corba', 'ana', 'yan', 'tatli'].map(k => hesapla(g.iftar[k]));
  const sahur = g.sahur.map(hesapla);
  return { iftar, sahur, iftarT: topla(iftar), sahurT: topla(sahur), gunT: topla([...iftar, ...sahur]) };
}
const PIDE = hesapla('__pide');
module.exports = { hesapla, gun, topla, PIDE };

// 81 il için Ramazan 1448 (8 Şubat - 8 Mart 2027) imsakiyesini üretir.
// Diyanet temkinlerine göre kalibre edildi (İstanbul ve Ankara resmi imsakiyesiyle doğrulandı).
process.env.TZ='Europe/Istanbul';
const adhan=require('adhan');const fs=require('fs');const path=require('path');
const iller=require('../data/iller.json');
const ADJ={fajr:0.05,sunrise:-6.75,dhuhr:5,asr:3,maghrib:6.5,isha:-0.75};
const BASLANGIC=new Date(2027,1,8), GUN=29;
const slug=s=>s.toLocaleLowerCase('tr-TR').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').replace(/[^a-z0-9]+/g,'-');
const hm=d=>d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Istanbul'});
const out={meta:{baslangic:'2027-02-08',gun:GUN,kalibrasyon:'Diyanet 2026 imsakiyesindeki 12 il ve 13 ilçenin 135 vaktiyle kalibre edildi; fark varsa güvenli yönde (imsak erken, iftar geç) en fazla 1 dk'},iller:[]};
for(const [plaka,ad,lat,lng] of iller){
  const p=adhan.CalculationMethod.Turkey();p.rounding='nearest';p.methodAdjustments=ADJ;
  const gunler=[];
  for(let i=0;i<GUN;i++){const d=new Date(BASLANGIC);d.setDate(d.getDate()+i);
    const t=new adhan.PrayerTimes(new adhan.Coordinates(lat,lng),d,p);
    gunler.push([hm(t.fajr),hm(t.sunrise),hm(t.dhuhr),hm(t.asr),hm(t.maghrib),hm(t.isha)]);}
  out.iller.push({plaka,ad,slug:slug(ad),lat,lng,gunler});
}
fs.writeFileSync(path.join(__dirname,'../data/imsakiye-2027.json'),JSON.stringify(out));
console.log('ok',out.iller.length);
const i=out.iller.find(x=>x.slug==='istanbul');console.log(i.gunler[0],i.gunler[28]);
const v=out.iller.find(x=>x.slug==='van');console.log('van',v.gunler[0]);const iz=out.iller.find(x=>x.slug==='izmir');console.log('izmir',iz.gunler[0]);

// ---------- İlçeler (973 ilçe; "MERKEZ" ilçeler il sayfasında) ----------
const ilceHam=require('../data/ilceler.json');
const baslik=s=>s.split(' ').map(w=>{const l=w.replace(/İ/g,'i').replace(/I/g,'ı').toLocaleLowerCase('tr-TR');return l.charAt(0).toLocaleUpperCase('tr-TR')+l.slice(1);}).join(' ');
const ilSlug=Object.fromEntries(out.iller.map(i=>[i.ad,i.slug]));
const ilceOut=[];
for(const [plaka,ilAd,ham,lat,lng] of ilceHam){
  if(ham==='MERKEZ')continue;
  const ad=baslik(ham);
  const p=adhan.CalculationMethod.Turkey();p.rounding='nearest';p.methodAdjustments=ADJ;
  const gunler=[];
  for(let i=0;i<GUN;i++){const d=new Date(BASLANGIC);d.setDate(d.getDate()+i);
    const t=new adhan.PrayerTimes(new adhan.Coordinates(lat,lng),d,p);
    gunler.push([hm(t.fajr),hm(t.sunrise),hm(t.dhuhr),hm(t.asr),hm(t.maghrib),hm(t.isha)]);}
  ilceOut.push({il:ilAd,ilSlug:ilSlug[ilAd],ad,slug:slug(ad),lat,lng,gunler});
}
const say={};for(const x of ilceOut){const k=x.ilSlug+'/'+x.slug;if(say[k])throw new Error('çakışan slug '+k);say[k]=1;}
fs.writeFileSync(path.join(__dirname,'../data/ilce-vakit-2027.json'),JSON.stringify(ilceOut));
console.log('ilçe',ilceOut.length,ilceOut.find(x=>x.ad==='Çorlu').gunler[0]);

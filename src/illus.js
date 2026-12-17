// Siteye özel, elle çizilmiş Ramazan illüstrasyonları (SVG). Telifsiz, hafif ve her ekranda net.
const N = '#16213a', N2 = '#22304f', G = '#d4a24c', GL = '#f3d58f', C = '#faf5ea', R = '#b5523b', O = '#3f6b4e', B = '#8a5a2b';

// Cami silueti: hero bandının altına
const skyline = `<svg class="skyline" viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<g fill="#0f182b">
<rect x="0" y="118" width="1440" height="32"/>
<path d="M60 118v-38a26 26 0 0 1 52 0v38z"/><rect x="40" y="70" width="8" height="48"/><path d="M38 70l6-22 6 22z"/>
<path d="M180 118v-30h90v30z"/><path d="M190 88a35 35 0 0 1 70 0z"/><rect x="222" y="40" width="6" height="14"/><circle cx="225" cy="38" r="3"/>
<rect x="290" y="30" width="10" height="88"/><path d="M287 30l8-30 8 30z"/><rect x="286" y="60" width="18" height="4"/>
<path d="M360 118v-22h180v22z"/><path d="M380 96a70 70 0 0 1 140 0z"/><path d="M340 118v-14a18 18 0 0 1 36 0v14zM524 118v-14a18 18 0 0 1 36 0v14z"/>
<rect x="446" y="12" width="8" height="16"/><path d="M450 2a6 6 0 1 0 6 9 5 5 0 1 1-6-9z" fill="${G}"/>
<rect x="580" y="22" width="11" height="96"/><path d="M577 22l8.5-34 8.5 34z"/><rect x="576" y="54" width="19" height="4"/><rect x="576" y="80" width="19" height="4"/>
<rect x="340" y="40" width="10" height="78" /><path d="M337 40l8-30 8 30z"/>
<path d="M700 118v-20a30 30 0 0 1 60 0v20zM770 118v-30h70v30z"/><path d="M778 88a27 27 0 0 1 54 0z"/>
<path d="M900 118v-26h150v26z"/><path d="M915 92a60 60 0 0 1 120 0z"/><rect x="972" y="24" width="6" height="12"/><circle cx="975" cy="22" r="3"/>
<rect x="880" y="36" width="10" height="82"/><path d="M877 36l8-30 8 30z"/><rect x="1060" y="36" width="10" height="82"/><path d="M1057 36l8-30 8 30z"/>
<path d="M1130 118v-34a24 24 0 0 1 48 0v34zM1200 118v-24h60v24z"/><path d="M1206 94a24 24 0 0 1 48 0z"/>
<rect x="1300" y="50" width="9" height="68"/><path d="M1297 50l7.5-26 7.5 26z"/><path d="M1330 118v-30a28 28 0 0 1 56 0v30z"/>
</g>
<g fill="${GL}" opacity=".85"><rect x="215" y="100" width="4" height="8" rx="2"/><rect x="231" y="100" width="4" height="8" rx="2"/><rect x="430" y="102" width="5" height="10" rx="2.5"/><rect x="447" y="102" width="5" height="10" rx="2.5"/><rect x="464" y="102" width="5" height="10" rx="2.5"/><rect x="950" y="100" width="5" height="10" rx="2.5"/><rect x="972" y="100" width="5" height="10" rx="2.5"/><rect x="994" y="100" width="5" height="10" rx="2.5"/><rect x="1225" y="102" width="4" height="8" rx="2"/></g>
</svg>`;

// Asılı fener
const fener = (h = 140, renk = G) => `<svg class="fener" width="${h * 0.43}" height="${h}" viewBox="0 0 60 140" aria-hidden="true">
<defs><radialGradient id="fg" cx="50%" cy="55%" r="55%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".6" stop-color="${GL}"/><stop offset="1" stop-color="${renk}"/></radialGradient></defs>
<line x1="30" y1="0" x2="30" y2="40" stroke="${renk}" stroke-width="1.5"/>
<circle cx="30" cy="42" r="4" fill="none" stroke="${renk}" stroke-width="2"/>
<path d="M18 56l12-10 12 10z" fill="${renk}"/><rect x="16" y="56" width="28" height="5" rx="1" fill="${renk}"/>
<path d="M17 61h26l5 30-5 22H17l-5-22z" fill="url(#fg)" stroke="${renk}" stroke-width="2"/>
<path d="M30 61v52M17 61l13 52M43 61l-13 52" stroke="${renk}" stroke-width="1" opacity=".55"/>
<rect x="15" y="113" width="30" height="5" rx="1" fill="${renk}"/><path d="M22 118h16l-8 12z" fill="${renk}"/>
<circle cx="30" cy="134" r="3" fill="${renk}"/></svg>`;

// İftar sofrası sahnesi
const iftarSofrasi = `<svg class="illus" viewBox="0 0 480 300" role="img" aria-label="Çorba, hurma, pide ve çaydan oluşan iftar sofrası illüstrasyonu">
<defs><linearGradient id="isg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${N}"/><stop offset="1" stop-color="${N2}"/></linearGradient></defs>
<rect width="480" height="300" rx="22" fill="url(#isg)"/>
<g fill="#fff" opacity=".7"><circle cx="60" cy="40" r="1.6"/><circle cx="140" cy="70" r="1.2"/><circle cx="420" cy="50" r="1.6"/><circle cx="300" cy="30" r="1.2"/><circle cx="210" cy="55" r="1"/></g>
<path d="M392 44a30 30 0 1 0 30 42 24 24 0 1 1-30-42z" fill="${GL}"/>
<line x1="70" y1="0" x2="70" y2="40" stroke="${G}"/><g transform="translate(55 38) scale(.5)">${'<path d="M18 56l12-10 12 10z" fill="' + G + '"/><path d="M17 61h26l5 30-5 22H17l-5-22z" fill="' + GL + '" stroke="' + G + '" stroke-width="2"/><path d="M22 118h16l-8 12z" fill="' + G + '"/>'}</g>
<ellipse cx="240" cy="250" rx="220" ry="40" fill="#7a4a24"/><ellipse cx="240" cy="242" rx="220" ry="40" fill="${B}"/><ellipse cx="240" cy="240" rx="200" ry="32" fill="#f6ead2"/>
<path d="M180 160q-8-14 0-26t0-24M200 158q-8-14 0-26t0-24M220 160q-8-14 0-26t0-24" stroke="#fff" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>
<ellipse cx="200" cy="200" rx="58" ry="14" fill="#e9a33a"/><path d="M142 200a58 40 0 0 0 116 0z" fill="${R}"/><path d="M150 210a52 30 0 0 0 100 0" fill="none" stroke="${C}" stroke-width="3" opacity=".6"/>
<ellipse cx="200" cy="198" rx="50" ry="10" fill="#f0b64a"/><circle cx="188" cy="196" r="3" fill="${R}"/><circle cx="210" cy="199" r="2.5" fill="${O}"/>
<ellipse cx="330" cy="236" rx="48" ry="12" fill="${C}" stroke="${G}" stroke-width="2"/>
<g fill="#5a2d14"><ellipse cx="312" cy="228" rx="13" ry="7" transform="rotate(-15 312 228)"/><ellipse cx="333" cy="225" rx="13" ry="7" transform="rotate(10 333 225)"/><ellipse cx="350" cy="231" rx="12" ry="6.5" transform="rotate(-5 350 231)"/><ellipse cx="324" cy="236" rx="12" ry="6.5"/></g>
<g fill="#7a3d1c" opacity=".6"><ellipse cx="309" cy="226" rx="4" ry="1.5"/><ellipse cx="330" cy="223" rx="4" ry="1.5"/></g>
<ellipse cx="108" cy="244" rx="62" ry="22" fill="#d79a4a"/><ellipse cx="108" cy="240" rx="56" ry="18" fill="#e8b468"/><path d="M68 238h80M72 246h72" stroke="#b77a33" stroke-width="2" stroke-dasharray="2 7"/>
<g transform="translate(398 168)"><path d="M0 0h26l-3 22q-3 8 0 16l3 22H0l3-22q3-8 0-16z" fill="#c3462a" opacity=".9"/><path d="M0 0h26l-1 6H1z" fill="#fff" opacity=".35"/><ellipse cx="13" cy="64" rx="22" ry="5" fill="${C}" stroke="${G}" stroke-width="1.5"/></g>
</svg>`;

// Sahur sahnesi: pencereden şafak, çay ve kahvaltılık
const sahur = `<svg class="illus" viewBox="0 0 480 300" role="img" aria-label="Pencereden şafak görünen sahur sofrası illüstrasyonu">
<defs><linearGradient id="shg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2747"/><stop offset=".65" stop-color="#3b4a7a"/><stop offset="1" stop-color="#e7a86a"/></linearGradient></defs>
<rect width="480" height="300" rx="22" fill="${C}"/>
<rect x="120" y="22" width="240" height="170" rx="120" ry="120" fill="url(#shg)"/><path d="M120 142h240M240 22v170" stroke="${C}" stroke-width="8"/>
<path d="M300 66a18 18 0 1 0 18 26 14 14 0 1 1-18-26z" fill="${GL}"/><g fill="#fff"><circle cx="170" cy="70" r="1.5"/><circle cx="200" cy="50" r="1.2"/><circle cx="275" cy="110" r="1.2"/></g>
<path d="M120 172l40-20 36 14 44-24 52 22 34-10 34 16v22H120z" fill="#0f182b" opacity=".75"/>
<rect x="100" y="186" width="280" height="10" rx="4" fill="${B}"/>
<rect x="40" y="226" width="400" height="16" rx="6" fill="${B}"/><rect x="40" y="238" width="400" height="40" fill="#e9dcc2"/>
<g transform="translate(112 168)"><path d="M0 0h24l-3 20q-3 8 0 15l3 21H0l3-21q3-7 0-15z" fill="#c3462a" opacity=".9"/><ellipse cx="12" cy="58" rx="20" ry="4.5" fill="${C}" stroke="${G}" stroke-width="1.5"/></g>
<ellipse cx="230" cy="222" rx="58" ry="10" fill="#fff" stroke="#e3d6bb" stroke-width="2"/><ellipse cx="212" cy="214" rx="15" ry="11" fill="#fff" stroke="#e3d6bb"/><circle cx="212" cy="214" r="6" fill="#f2b632"/>
<rect x="234" y="206" width="30" height="16" rx="3" fill="#fbf7ee" stroke="#e3d6bb"/><g fill="#4a5a2c"><circle cx="276" cy="216" r="4"/><circle cx="284" cy="212" r="4"/></g>
<path d="M310 226q30-26 70 0z" fill="#d79a4a"/><path d="M318 220q20-12 54 0" stroke="#b77a33" stroke-width="2" fill="none" stroke-dasharray="3 6"/>
<path d="M120 160q-6-10 0-20t0-18" stroke="#9aa5bd" stroke-width="2.5" fill="none" opacity=".6"/>
</svg>`;

// Dua: açık eller ve hilal
const dua = `<svg class="illus" viewBox="0 0 480 300" role="img" aria-label="Dua için açılmış eller ve hilal illüstrasyonu">
<rect width="480" height="300" rx="22" fill="${N}"/>
<g stroke="${G}" stroke-width="2" opacity=".35">${Array.from({ length: 12 }, (_, i) => { const a = (-160 + i * 12.7) * Math.PI / 180; return `<line x1="${240 + Math.cos(a) * 70}" y1="${120 + Math.sin(a) * 70}" x2="${240 + Math.cos(a) * 150}" y2="${120 + Math.sin(a) * 150}"/>`; }).join('')}</g>
<path d="M240 58a30 30 0 1 0 30 42 24 24 0 1 1-30-42z" fill="${GL}"/>
<g fill="#e7b98f" stroke="#c48f63" stroke-width="2">
<path d="M150 290v-60q-12-10-10-34l4-40q2-10 10-8t8 12l2 26 6-56q2-10 10-9t8 11l-2 52 10-60q2-10 10-9t8 11l-6 64 10-46q2-9 10-8t7 11l-10 72q-4 24-26 36v40z"/>
<path d="M330 290v-60q12-10 10-34l-4-40q-2-10-10-8t-8 12l-2 26-6-56q-2-10-10-9t-8 11l2 52-10-60q-2-10-10-9t-8 11l6 64-10-46q-2-9-10-8t-7 11l10 72q4 24 26 36v40z"/>
</g>
<g fill="#fff" opacity=".6"><circle cx="70" cy="60" r="1.6"/><circle cx="400" cy="80" r="1.6"/><circle cx="420" cy="200" r="1.2"/><circle cx="60" cy="180" r="1.2"/></g>
</svg>`;

// Küçük ikonlar (kartlar için, 64x64)
const ikon = {
  corba: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M24 20q-4-6 0-11M32 20q-4-6 0-11M40 20q-4-6 0-11" stroke="${G}" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="30" rx="24" ry="6" fill="#f0b64a"/><path d="M8 30a24 20 0 0 0 48 0z" fill="${R}"/><ellipse cx="32" cy="54" rx="12" ry="3" fill="${R}"/></svg>`,
  hurma: `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="46" rx="26" ry="8" fill="${C}" stroke="${G}" stroke-width="2"/><g fill="#5a2d14"><ellipse cx="22" cy="38" rx="9" ry="5" transform="rotate(-20 22 38)"/><ellipse cx="36" cy="36" rx="9" ry="5" transform="rotate(10 36 36)"/><ellipse cx="44" cy="42" rx="8" ry="4.5"/><ellipse cx="30" cy="44" rx="8" ry="4.5"/></g></svg>`,
  cay: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 10h24l-3 18q-3 7 0 13l3 15H20l3-15q3-6 0-13z" fill="#c3462a"/><path d="M20 10h24l-1 5H21z" fill="#fff" opacity=".4"/><ellipse cx="32" cy="57" rx="18" ry="4" fill="${C}" stroke="${G}" stroke-width="2"/></svg>`,
  su: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 10h28l-4 46H22z" fill="#cfe4f2" stroke="#7fa9c7" stroke-width="2"/><path d="M20 26h24l-3 30H23z" fill="#8cc0e3"/><path d="M44 14q10-8 14 2-8 6-14-2z" fill="${O}"/></svg>`,
  hilal: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M30 8a24 24 0 1 0 24 34 19 19 0 1 1-24-34z" fill="${G}"/><path d="M46 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${GL}"/></svg>`,
  takvim: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="12" width="48" height="44" rx="6" fill="${C}" stroke="${N}" stroke-width="2.5"/><rect x="8" y="12" width="48" height="12" rx="6" fill="${N}"/><path d="M20 6v12M44 6v12" stroke="${G}" stroke-width="4" stroke-linecap="round"/><path d="M32 30a9 9 0 1 0 9 13 7 7 0 1 1-9-13z" fill="${G}"/></svg>`,
  soru: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="${N}"/><path d="M24 25q0-10 9-10t9 8q0 6-7 9-3 2-3 7" stroke="${GL}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="32" cy="47" r="3.5" fill="${GL}"/></svg>`,
  eller: `<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="#e7b98f" stroke="#c48f63" stroke-width="1.5"><path d="M14 60V46q-4-3-3-10l1-12q1-3 3-2t2 4l1 7 2-16q1-3 3-2t2 3v14l3-16q1-3 3-2t2 3l-2 18v4q0 10-7 14v4z"/><path d="M50 60V46q4-3 3-10l-1-12q-1-3-3-2t-2 4l-1 7-2-16q-1-3-3-2t-2 3v14l-3-16q-1-3-3-2t-2 3l2 18v4q0 10 7 14v4z"/></g><path d="M32 4a7 7 0 1 0 7 10 5.5 5.5 0 1 1-7-10z" fill="${G}"/></svg>`,
  lokum: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="22" width="48" height="34" rx="5" fill="${R}"/><path d="M8 32h48" stroke="${G}" stroke-width="3"/><path d="M32 22c-8-14-20-8-10 0M32 22c8-14 20-8 10 0" fill="none" stroke="${G}" stroke-width="3"/><rect x="28" y="22" width="8" height="34" fill="${G}"/></svg>`,
  saat: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="34" r="24" fill="${C}" stroke="${N}" stroke-width="3"/><path d="M32 18v16l10 7" stroke="${R}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M26 6h12" stroke="${N}" stroke-width="4" stroke-linecap="round"/></svg>`,
  fener: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 2v10" stroke="${G}" stroke-width="2"/><path d="M22 18l10-7 10 7z" fill="${G}"/><path d="M22 18h20l4 18-4 14H22l-4-14z" fill="${GL}" stroke="${G}" stroke-width="2.5"/><path d="M26 50h12l-6 10z" fill="${G}"/></svg>`
};
const kategoriIkon = { 'Sahur': 'cay', 'İftar': 'corba', 'Sağlık': 'su', 'Özel Durumlar': 'eller', 'Bayram': 'lokum', 'Pratik': 'takvim' };

module.exports = { skyline, fener, iftarSofrasi, sahur, dua, ikon, kategoriIkon };

'use strict';
/* =================== BANK SOALAN MATEMATIK (dipindah dari TerokaMath, 28 Nov 2026) ===================
   Guru tapis & pilih soalan (T1–T3), susun dalam "Kertas saya", edit salinan, tambah soalan sendiri,
   cetak kertas + skema. Disimpan dalam pelayar (localStorage).
   Kertas: st = 'ABC' | 'A' | 'kuiz' · dw = dwibahasa · kepala = kulit (semua medan bebas, on{} = papar/sembunyi).
   Nombor soalan bermula semula setiap bahagian (A 1–20, B 1–5, C 1–6); mod kuiz 1 hingga akhir.
   Suntingan soalan bank disimpan sebagai laluan: ed = {'parts.0.items.1.t': '…'}.
   Penanda teks: FR(a|b) pecahan · VC(a|b) vektor · RT(x) punca · CH(a|b|c) pilihan bulat/garis. */
const app = document.getElementById('app');
const KEY = 'banksoalan-pratonton';
const BAB = {
  1: ['Nombor Nyata', 'Faktor dan Gandaan', 'Nisbah, Kadar dan Kadaran', 'Ungkapan Algebra', 'Persamaan Linear', 'Garis dan Sudut', 'Segi Tiga', 'Pengendalian Data'],
  2: ['Pola dan Jujukan', 'Pemfaktoran dan Pecahan Algebra', 'Rumus Algebra', 'Poligon', 'Bulatan', 'Bentuk Geometri Tiga Dimensi', 'Koordinat', 'Graf Fungsi', 'Laju dan Pecutan', 'Kecerunan Garis Lurus', 'Transformasi Isometri', 'Sukatan Kecenderungan Memusat', 'Kebarangkalian Mudah'],
  4: ['Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah', 'Asas Nombor', 'Penaakulan Logik', 'Operasi Set', 'Rangkaian dalam Teori Graf', 'Ketaksamaan Linear dalam Dua Pemboleh Ubah', 'Graf Gerakan', 'Sukatan Serakan Data Tak Terkumpul', 'Kebarangkalian Peristiwa Bergabung', 'Matematik Pengguna: Pengurusan Kewangan'],
  5: ['Ubahan', 'Matriks', 'Matematik Pengguna: Insurans', 'Matematik Pengguna: Percukaian', 'Kekongruenan, Pembesaran dan Gabungan Transformasi', 'Nisbah dan Graf Fungsi Trigonometri', 'Sukatan Serakan Data Terkumpul', 'Pemodelan Matematik'],
  3: ['Indeks', 'Bentuk Piawai', 'Matematik Pengguna: Simpanan dan Pelaburan, Kredit dan Hutang', 'Lukisan Berskala', 'Nisbah Trigonometri', 'Sudut dan Tangen bagi Bulatan', 'Pelan dan Dongakan', 'Lokus dalam Dua Dimensi', 'Garis Lurus']
};
const DATA = { 1: typeof BS_T1 !== 'undefined' ? BS_T1 : [], 2: typeof BS_T2 !== 'undefined' ? BS_T2 : [], 3: typeof BS_T3 !== 'undefined' ? BS_T3 : [], 4: typeof BS_T4 !== 'undefined' ? BS_T4 : [], 5: typeof BS_T5 !== 'undefined' ? BS_T5 : [] };
const BYID = {}; [1, 2, 3, 4, 5].forEach(t => DATA[t].forEach(q => { q.t = t; BYID[q.id] = q; }));
const FIG = Object.assign({}, typeof BS_FIG !== 'undefined' ? BS_FIG : {});
const BHG = { A: ['A', 'Objektif', 'var(--A)'], B: ['B', 'Pelbagai bentuk', 'var(--B)'], C: ['C', 'Subjektif', 'var(--C)'],
  // SPM Kertas 2 (T4–T5): kod X/Y/Z dicetak sebagai Bahagian A/B/C
  X: ['A', 'Struktur', 'var(--A)', 'Kertas 2 · Bahagian A'], Y: ['B', 'Struktur', 'var(--B)', 'Kertas 2 · Bahagian B'], Z: ['C', 'Struktur, pilih satu', 'var(--C)', 'Kertas 2 · Bahagian C'] };
const SPM = t => t > 3;
const bhgLbl = (k, t) => SPM(t) ? (k === 'A' ? 'Kertas 1' : BHG[k][3]) : k;
const ARAS = { R: ['Rendah', 'var(--R)'], S: ['Sederhana', 'var(--S)'], T: ['Tinggi', 'var(--T)'] };
const JENIS = { bp: 'Benar/Palsu', tanda: 'Tandakan', bulat: 'Bulatkan', garis: 'Gariskan', isi: 'Isi tempat kosong', pad: 'Padanan', label: 'Label', jadual: 'Lengkapkan jadual' };
const STR = { ABC: 'Bahagian A, B, C', A: 'Bahagian A sahaja', kuiz: 'Tanpa bahagian (Kuiz)', K1: 'SPM Kertas 1', K2: 'SPM Kertas 2' };
const STRT = t => SPM(t) ? ['K1', 'K2'] : ['ABC', 'A', 'kuiz'];
const ON = { logo: 'Logo', kotak: 'Mata pelajaran & masa', nama: 'Nama & kelas', kp: 'No. Kad Pengenalan', jangan: '“Jangan buka…”', arahan: 'Arahan', pem: 'Jadual pemeriksa', nota: 'Nota halaman', nomsurat: 'Nombor muka surat', kulit: 'Kulit satu halaman', tamat: '“Kertas soalan tamat”' };
const DEFON = {
  ABC: { logo: 1, kotak: 1, kp: 1, jangan: 1, nama: 1, arahan: 1, pem: 1, nota: 1, nomsurat: 1, kulit: 1, tamat: 1 },
  A: { logo: 1, kotak: 1, kp: 0, jangan: 0, nama: 1, arahan: 1, pem: 1, nota: 0, nomsurat: 1, kulit: 0, tamat: 1 },
  kuiz: { logo: 1, kotak: 1, kp: 0, jangan: 0, nama: 1, arahan: 1, pem: 0, nota: 0, kulit: 0, tamat: 0 },
  K1: { logo: 1, kotak: 1, kp: 1, jangan: 1, nama: 1, arahan: 1, pem: 0, nota: 1, nomsurat: 1, kulit: 1, tamat: 1 },
  K2: { logo: 1, kotak: 1, kp: 1, jangan: 1, nama: 1, arahan: 1, pem: 1, nota: 1, nomsurat: 1, kulit: 1, tamat: 1 }
};
const ROM = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bi = (dw, bm, en) => dw ? `${bm} / <i>${en}</i>` : bm;

/* ---------- penanda matematik ---------- */
function mk(s) {
  s = String(s == null ? '' : s);
  const tags = { FR: 2, VC: 2, RT: 1, CH: 99 };
  let out = '', i = 0;
  while (i < s.length) {
    const m = /^(FR|VC|RT|CH)\(/.exec(s.slice(i, i + 3));
    if (!m) { out += s[i++]; continue; }
    let d = 0, j = i + 2, parts = [''], ok = false;
    for (; j < s.length; j++) {
      const c = s[j];
      if (c === '(') { d++; if (d === 1) continue; }
      if (c === ')') { d--; if (d === 0) { ok = true; break; } }
      if (c === '|' && d === 1 && tags[m[1]] > 1) { parts.push(''); continue; }
      parts[parts.length - 1] += c;
    }
    if (!ok) { out += s[i++]; continue; }
    const P = parts.map(mk), [a, b] = P;
    if (m[1] === 'FR') out += `<span class="fr"><span>${a}</span><span>${b || ''}</span></span>`;
    else if (m[1] === 'VC') out += `<span class="vc"><i>(</i><span class="fr"><span>${a}</span><span>${b || ''}</span></span><i>)</i></span>`;
    else if (m[1] === 'CH') out += `<span class="ch">${P.map(x => `<span>${x}</span>`).join('')}</span>`;
    else out += `<span class="rt">√<span>${a}</span></span>`;
    i = j + 1;
  }
  return out;
}
/* Dwibahasa: pasangkan BM dan BI baris demi baris; baris yang sama (cth. ungkapan matematik) dipapar sekali sahaja. */
const pasang = (bm, en) => { const a = String(bm || '').split(/<br\s*\/?>/i), b = String(en || '').split(/<br\s*\/?>/i);
  return a.length === b.length ? a.map((x, i) => [x, b[i].trim() === x.trim() ? '' : b[i]]) : null; };
const T = (bm, en, dw) => { if (!(dw && en)) return mk(bm); const p = pasang(bm, en);
  return p ? p.map(([x, y]) => `<div>${mk(x)}</div>${y ? `<div class="en">${mk(y)}</div>` : ''}`).join('') : mk(bm) + `<div class="en">${mk(en)}</div>`; };

/* ---------- simpanan kertas ---------- */
let D;
const newPaper = n => ({ id: 'k' + Date.now(), nama: 'Kertas ' + n, st: 'ABC', dw: false, kepala: {}, items: [] });
function load() {
  try { D = JSON.parse(localStorage.getItem(KEY)); } catch (e) { D = null; }
  if (!D || !Array.isArray(D.papers) || !D.papers.length) D = { cur: 'k1', papers: [Object.assign(newPaper(1), { id: 'k1' })] };
  if (!D.papers.some(p => p.id === D.cur)) D.cur = D.papers[0].id;
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { toast('Storan penuh'); } };
const P = () => D.papers.find(p => p.id === D.cur);
const ST = { t: 2, bab: [], dw: false, bhg: {}, aras: {}, open: {} };
const stOf = p => STR[p.st] ? p.st : 'ABC';
const tingOf = p => { const r = p.items.find(e => e.ref && BYID[e.ref]); return r ? BYID[r.ref].t : ST.t; };
const onOf = (p, k) => { const o = (p.kepala || {}).on || {}; return k in o ? !!o[k] : !!DEFON[stOf(p)][k]; };

function setPath(o, path, v) {
  const ks = path.split('.'); let c = o;
  for (let i = 0; i < ks.length - 1; i++) { if (c[ks[i]] == null) c[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; c = c[ks[i]]; }
  c[ks[ks.length - 1]] = v;
}
// soalan B format lama (items terus) → satu bahagian
function norm(q) {
  if (q.bhg === 'B' && !q.parts && q.items) { q.parts = [{ l: '', jenis: q.jenis || 'bp', q: '', items: q.items, kanan: q.kanan, jadual: q.jadual, m: q.items.length, aras: 'R' }]; delete q.items; }
  return q;
}
/* item kertas → soalan lengkap (bank + suntingan) */
function resolve(e) {
  let q;
  if (e.custom) q = norm(Object.assign({ own: true }, e.custom));
  else {
    const b = BYID[e.ref]; if (!b) return null;
    const ed = e.ed || {}; q = JSON.parse(JSON.stringify(b));
    Object.keys(ed).forEach(k => { if (/^[\w.]+$/.test(k) && (ed[k] == null || typeof ed[k] !== 'object')) setPath(q, k, ed[k]); });
    norm(q);
  }
  // bahagian yang dibuang guru (e.off = indeks asal); _k = indeks asal untuk suntingan
  if (q.parts) {
    const off = e.off || [];
    q.parts = q.parts.map((p, k) => Object.assign({}, p, { _k: k })).filter(p => !off.includes(p._k));
    if (off.length) q.parts.forEach((p, i, a) => { p.l = a.length > 1 ? '(' + 'abcdefghij'[i] + ')' : ''; });
  }
  return q;
}
const marksOf = q => q.parts ? q.parts.reduce((a, p) => a + (+p.m || 0), 0) : (+q.m || 0);
function arasMarks(q) {
  const o = { R: 0, S: 0, T: 0 };
  if (q.parts) q.parts.forEach(p => { if (o[p.aras] != null) o[p.aras] += +p.m || 0; });
  else if (o[q.aras] != null) o[q.aras] += +q.m || 0;
  return o;
}
const arasSet = q => { const a = arasMarks(q); return Object.keys(a).filter(k => a[k] > 0); };
const babsOf = q => q.babs || (q.bab ? [q.bab] : []);

/* ---------- papar soalan ---------- */
const figH = (id, big) => id && FIG[id] ? `<div class="fig${big ? ' big' : ''}">${FIG[id]}</div>` : '';
function tbl(jd, dw) {
  if (!jd || !jd.r) return '';
  return `<table class="tb qt">${jd.r.map((r, i) => `<tr>${r.map((c, j) => j === 0 ? `<th>${mk(c)}${dw && jd.re && jd.re[i] ? `<div class="en">${mk(jd.re[i])}</div>` : ''}</th>`
    : c === '?' ? '<td class="bl"></td>' : `<td>${mk(c)}</td>`).join('')}</tr>`).join('')}</table>`;
}
function partB(pt, o) {
  const dw = o.dw, it = pt.items || [], j = pt.jenis;
  let h = `<div class="bq"><span class="l">${esc(pt.l || '')}</span><div>`;
  if (pt.q) h += `<div class="qt">${T(pt.q, pt.qe, dw)}</div>`;
  h += figH(pt.fig);
  if (j !== 'jadual') h += tbl(pt.jadual, dw);
  if (j === 'pad') h += `<div class="pad qt">${it.map((x, i) => `<div class="r">${T(x.t, x.te, dw)}</div><div class="dt">•</div><div></div><div class="dt">•</div><div class="r">${T((pt.kanan || [])[i] || '', (pt.kanane || [])[i], dw)}</div>`).join('')}</div>`;
  else if (j === 'jadual') h += tbl(pt.jadual, dw);
  else if (j === 'bp' || j === 'tanda' || j === 'label') h += `<table class="tb bt qt">${it.map(x => `<tr><td>${T(x.t, x.te, dw)}</td><td class="bx">${j === 'tanda' ? '<span class="box"></span>' : ''}</td></tr>`).join('')}</table>`;
  else h += `<ol class="li qt${it.length < 2 ? ' one' : ''}">${it.map(x => `<li>${T(x.t, x.te, dw)}</li>`).join('')}</ol>`;
  return h + `<div class="mk">[${+pt.m || 0} ${bi(dw, 'markah', 'marks')}]</div></div></div>`;
}
function partC(pt, o) {
  const dw = o.dw;
  let h = `<div class="cq"><span class="l">${esc(pt.l || '')}</span><div><div class="qt">${T(pt.q, pt.qe, dw)}</div><div class="mk">[${+pt.m || 0} ${bi(dw, 'markah', 'marks')}]</div>${figH(pt.fig, pt.big)}${tbl(pt.jadual, dw)}`;
  if (o.print && !pt.big) h += `<div class="ja">${bi(dw, 'Jawapan', 'Answer')}:</div><div class="sp" style="min-height:${pt.ruang || 12 + 9 * (+pt.m || 1)}mm"></div>`;
  return h + '</div></div>';
}
function body(q, o) {
  o = o || {};
  let h = q.q ? `<div class="qt">${T(q.q, q.qe, o.dw)}</div>` : '';
  h += figH(q.fig);
  if (q.bhg === 'A' && q.pil) h += `<div class="op qt">${q.pil.map((p, i) => `<div><b>${'ABCD'[i]}</b><span>${T(p, (q.pe || [])[i], o.dw)}</span></div>`).join('')}</div>`;
  if (q.parts) h += q.parts.map(pt => q.bhg === 'B' ? partB(pt, o) : partC(pt, o)).join('');
  return h;
}
function skema(q) {
  if (q.bhg === 'A') return `<b>${esc(q.jaw || '?')}</b>${q.sk ? ` &nbsp;·&nbsp; ${mk(q.sk)}` : ''}`;
  if (q.bhg === 'B') return (q.parts || []).map(pt => {
    const it = pt.items || [];
    const a = it.map((x, i) => pt.jenis === 'pad' ? `${mk(x.t)} → <b>${mk(x.a)}</b>`
      : pt.jenis === 'tanda' ? `${it.length > 1 ? '(' + ROM[i] + ') ' : ''}<b>${x.a ? '✓' : '✗'}</b>`
      : `${it.length > 1 ? '(' + ROM[i] + ') ' : ''}<b>${mk(x.a)}</b>`).join(pt.jenis === 'pad' ? '<br>' : ' &nbsp; ');
    return `<div class="skp">${pt.l ? `<b>${esc(pt.l)}</b> ` : ''}${a} <span class="mm">[${+pt.m || 0}]</span>${pt.sk ? `<div class="why">${mk(pt.sk)}</div>` : ''}</div>`;
  }).join('');
  return (q.parts || []).map(p => `<div class="skp"><b>${esc(p.l)}</b> <span class="mm">[${+p.m || 0}]</span><div>${mk(p.sk || '')}</div></div>`).join('');
}
function tags(q) {
  const b = BHG[q.bhg], ar = arasSet(q), bs = babsOf(q), t = q.t || ST.t;
  const jn = q.bhg === 'B' && q.parts ? [...new Set(q.parts.map(p => JENIS[p.jenis] || ''))].join(' + ') : b[1];
  return `<div class="tg"><span class="b${q.bhg}">${bhgLbl(q.bhg, t)} · ${jn}</span>
    ${bs.length ? `<span>Bab ${bs.join(', ')}${bs.length === 1 ? ' ' + esc(BAB[t][bs[0] - 1] || '') : ''}</span>` : ''}
    <span>${ar.map(a => `<b class="a${a}">${ARAS[a][0]}</b>`).join(' → ')}</span>${q.kbat ? '<span>KBAT</span>' : ''}<span>${marksOf(q)} markah</span></div>`;
}
function why(q) {
  if (q.why) return q.why + (q.kon ? ' · ' + q.kon : '');
  if (q.parts) return q.parts.map(p => `${p.l || ''} ${ARAS[p.aras] ? ARAS[p.aras][0] : ''}${p.kon ? ' · ' + p.kon : ''}`.trim()).join(' | ');
  return '';
}

/* ---------- halaman utama bank ---------- */
const inPaper = id => P().items.some(e => e.ref === id);
const pilih = o => Object.keys(o).filter(k => o[k]);
function filtered() {
  const b = pilih(ST.bhg), a = pilih(ST.aras);
  return DATA[ST.t].filter(q => (!b.length || b.includes(q.bhg)) && (!ST.bab.length || babsOf(q).some(x => ST.bab.includes(x)))
    && (!a.length || arasSet(q).some(x => a.includes(x))));
}
function paperStats(p) {
  const s = { A: 0, B: 0, C: 0, X: 0, Y: 0, Z: 0, m: 0, R: 0, S: 0, T: 0 };
  // SPM K2 Bahagian C: calon jawab satu sahaja → markah = soalan C terbesar, aras = purata soalan C
  const rows = printable(p), zs = stOf(p) === 'K2' ? rows.filter(r => r.q.bhg === 'Z') : [];
  rows.forEach(({ q }) => { s[q.bhg]++; if (zs.length && q.bhg === 'Z') return; s.m += marksOf(q); const a = arasMarks(q); s.R += a.R; s.S += a.S; s.T += a.T; });
  if (zs.length) { s.m += Math.max(...zs.map(r => marksOf(r.q))); zs.forEach(({ q }) => { const a = arasMarks(q); s.R += a.R / zs.length; s.S += a.S / zs.length; s.T += a.T / zs.length; }); }
  return s;
}
const SAS = { R: 50, S: 30, T: 20 };
function viewKP() {
  const p = P(), s = paperStats(p), tot = s.R + s.S + s.T || 1, pc = k => s.m ? Math.round(s[k] / tot * 100) : 0;
  return `<aside class="kp" aria-label="Kertas saya"><h2>KERTAS SAYA</h2>
    <select id="kSel" aria-label="Pilih kertas">${D.papers.map(x => `<option value="${x.id}"${x.id === D.cur ? ' selected' : ''}>${esc(x.nama)}</option>`).join('')}</select>
    <div class="row"><button class="ck sm" id="kNew">+ Kertas baharu</button><button class="ck sm" id="kRen" aria-label="Namakan semula">✎</button><button class="ck sm" id="kDel" aria-label="Padam kertas">🗑</button></div>
    <div class="sec"><span>Struktur</span><b class="sm">${STR[stOf(p)]}</b></div>
    ${stOf(p) === 'kuiz' || stOf(p) === 'K1' ? `<div class="sec"><span>Soalan</span><b>${s.A + s.B + s.C}</b></div>` : (stOf(p) === 'A' ? ['A'] : stOf(p) === 'K2' ? ['X', 'Y', 'Z'] : ['A', 'B', 'C']).map(k => `<div class="sec"><span>${BHG[k][0]} · ${BHG[k][1]}</span><b>${s[k]}</b></div>`).join('')}
    <div class="sec"><span>Jumlah markah</span><b>${s.m}</b></div>
    <p class="hint" style="margin-top:10px">Aras ikut markah (sasaran 5 : 3 : 2)</p>
    <div class="bar">${['R', 'S', 'T'].map(k => `<i style="width:${pc(k)}%;background:${ARAS[k][1]}"></i>`).join('')}</div>
    ${['R', 'S', 'T'].map(k => { const d = pc(k) - SAS[k], ok = Math.abs(d) <= 5;
      return `<div class="ar"><i style="background:${ARAS[k][1]}"></i><span>${ARAS[k][0]} (${SAS[k]}%)</span><b>${pc(k)}%</b><em class="${ok ? 'ok' : 'no'}">${!s.m ? '' : ok ? '✓ OK' : d > 0 ? 'lebih' : 'kurang'}</em></div>`; }).join('')}
    <div class="ks"><b>Soalan dalam kertas</b>${p.items.length ? p.items.map((e, i) => { const q = resolve(e); if (!q) return '';
      const bs = babsOf(q); return `<div class="ki"><span class="b">${BHG[q.bhg][0]}</span><span class="t">${bs.length ? 'Bab ' + bs.join(', ') + (bs.length === 1 ? ' · ' + esc(BAB[q.t || ST.t][bs[0] - 1] || '') : '') : 'Soalan sendiri'}</span><span class="m">${marksOf(q)}m</span><button data-rmi="${i}" aria-label="Buang soalan dari kertas">✕</button></div>`; }).join('') : '<p class="hint">Belum ada soalan. Tekan “+ Tambah” pada soalan.</p>'}</div>
    <p class="hint awk">⚠ Disimpan dalam pelayar komputer ini sahaja. Muat turun Word sebagai simpanan. <a href="#" id="kAm">Amaran &amp; simpanan</a></p></aside>`;
}
function viewBank() {
  const list = filtered(), babs = BAB[ST.t];
  const cp = (k, v, l) => `<button class="fx" data-rm="${k}:${v}" aria-label="Buang penapis ${esc(l)}">${esc(l)} ✕</button>`;
  const chips = pilih(ST.bhg).map(k => cp('bhg', k, SPM(ST.t) ? bhgLbl(k, ST.t) : 'Bahagian ' + k)).concat(pilih(ST.aras).map(k => cp('aras', k, ARAS[k][0])),
    ST.bab.map(n => cp('bab', n, 'Bab ' + n))).join('');
  const cards = list.map(q => `<article class="q${inPaper(q.id) ? ' on' : ''}" data-id="${q.id}">${tags(q)}${body(q, { dw: ST.dw })}
      <div class="an${ST.open[q.id] ? ' on' : ''}">${skema(q)}${why(q) ? `<span class="why">Aras: ${esc(why(q))}</span>` : ''}</div>
      <div class="rw"><button class="ck sm" data-ans="${q.id}">Jawapan</button><button class="ck sm lpr" data-lapor="${q.id}" title="Lapor masalah pada soalan ini">⚑ Lapor</button><button class="ck sm${inPaper(q.id) ? ' in' : ''}" data-add="${q.id}">${inPaper(q.id) ? '✓ Dalam kertas' : '+ Tambah'}</button></div></article>`).join('');
  return `<div class="tabs" role="tablist">${[1, 2, 3].map(t => `<button role="tab" data-t="${t}" aria-selected="${ST.t === t}"><b>${t}</b><small>TINGKATAN</small></button>`).join('')}<a class="ck pri tsc" href="#/kertas">Susun, edit &amp; cetak (${P().items.length})</a></div>
    <div class="g3"><aside class="fp" aria-label="Penapis">
      <div class="fh"><h2>Penapis</h2><button id="fClr">Kosongkan semua</button></div>
      <div class="fk">${SPM(ST.t) ? 'KERTAS' : 'BAHAGIAN'}</div>
      ${SPM(ST.t) ? (() => { const k2 = ['X', 'Y', 'Z'].some(k => ST.bhg[k]);
        return `<div class="fkt"><button class="chip" data-bhg="A" aria-pressed="${!!ST.bhg.A}" style="--c:var(--A)">Kertas 1 <small>Objektif</small></button>
          <button class="chip" data-kt2 aria-pressed="${k2}" aria-expanded="${k2}" style="--c:var(--B)">Kertas 2 <small>Struktur</small></button>
          ${k2 ? `<div class="fks" role="group" aria-label="Bahagian Kertas 2">${['X', 'Y', 'Z'].map(k => `<button class="chip" data-bhg="${k}" aria-pressed="${!!ST.bhg[k]}" style="--c:${BHG[k][2]}">Bahagian ${BHG[k][0]}</button>`).join('')}</div>` : ''}</div>`; })()
      : `<div class="fb">${['A', 'B', 'C'].map(k => `<button class="chip" data-bhg="${k}" aria-pressed="${!!ST.bhg[k]}" style="--c:${BHG[k][2]}" title="${BHG[k][1]}">${k}</button>`).join('')}</div>`}
      <div class="fk">ARAS</div>
      <div class="fb">${['R', 'S', 'T'].map(k => `<button class="chip" data-aras="${k}" aria-pressed="${!!ST.aras[k]}" style="--c:${ARAS[k][1]}">${ARAS[k][0]}</button>`).join('')}</div>
      <div class="fk">BAB</div>
      <div class="fbab">${babs.map((b, i) => { const n = i + 1, c = DATA[ST.t].filter(q => babsOf(q).includes(n)).length;
        return `<label class="${ST.bab.includes(n) ? 'on' : ''}"><input type="checkbox" data-bab="${n}"${ST.bab.includes(n) ? ' checked' : ''}><span>${n}. ${esc(b)}</span><small>${c}</small></label>`; }).join('')}</div>
      <label class="fc"><input type="checkbox" id="fDw"${ST.dw ? ' checked' : ''}> Papar Bahasa Inggeris</label>
    </aside>
    <section aria-label="Senarai soalan"><div class="fa"><b>${list.length} soalan</b>${chips}</div>${cards || `<div class="empty">${DATA[ST.t].length ? 'Tiada soalan bagi tapisan ini.' : `Belum ada soalan untuk Tingkatan ${ST.t}.<br>Akan ditambah tidak lama lagi.`}</div>`}</section>${viewKP()}</div>`;
}

/* ---------- susunan kertas ---------- */
function printable(p) {
  const st = stOf(p), all = p.items.map((e, i) => ({ e, i, q: resolve(e) })).filter(x => x.q);
  return st === 'A' || st === 'K1' ? all.filter(x => x.q.bhg === 'A') : st === 'K2' ? all.filter(x => 'XYZ'.includes(x.q.bhg)) : all.filter(x => !'XYZ'.includes(x.q.bhg));
}
function sections(p) {
  const st = stOf(p), all = printable(p);
  if (st === 'kuiz' || st === 'K1') return [{ b: null, rows: all }];
  if (st === 'K2') return ['X', 'Y', 'Z'].map(b => ({ b, lb: BHG[b][0], pilih1: b === 'Z', rows: all.filter(x => x.q.bhg === b) }));
  return (st === 'A' ? ['A'] : ['A', 'B', 'C']).map(b => ({ b, lb: b, rows: all.filter(x => x.q.bhg === b) }));
}
function defAr(st) {
  const L = [];
  if (st === 'K1') return [['Jawab semua soalan.', 'Answer all questions.'],
    ['Setiap soalan diikuti oleh empat pilihan jawapan, iaitu A, B, C dan D. Bagi setiap soalan, pilih satu jawapan sahaja.', 'Each question is followed by four alternative answers, A, B, C and D. For each question, choose one answer only.'],
    ['Rajah yang mengiringi soalan tidak dilukis mengikut skala kecuali dinyatakan.', 'The diagrams in the questions provided are not drawn to scale unless stated.'],
    ['Penggunaan kalkulator saintifik yang tidak boleh diprogram dibenarkan.', 'The usage of a non-programmable scientific calculator is permitted.']];
  if (st === 'K2') return [['Kertas soalan ini mengandungi tiga bahagian: Bahagian A, Bahagian B dan Bahagian C.', 'This question paper consists of three sections: Section A, Section B and Section C.'],
    ['Jawab semua soalan dalam Bahagian A dan Bahagian B.', 'Answer all questions in Section A and Section B.'],
    ['Jawab mana-mana satu soalan daripada Bahagian C.', 'Answer any one question from Section C.'],
    ['Tulis jawapan anda dalam ruang yang disediakan dalam kertas soalan ini.', 'Write your answers in the spaces provided in this question paper.'],
    ['Tunjukkan langkah-langkah penting dalam kerja mengira anda.', 'Show the important steps in your working.'],
    ['Penggunaan kalkulator saintifik yang tidak boleh diprogram dibenarkan.', 'The usage of a non-programmable scientific calculator is permitted.']];
  if (st === 'ABC') L.push(['Kertas soalan ini mengandungi tiga bahagian: Bahagian A, Bahagian B dan Bahagian C.', 'This question paper consists of three sections: Section A, Section B and Section C.']);
  L.push(['Jawab semua soalan.', 'Answer all questions.']);
  if (st === 'ABC') L.push(['Bagi Bahagian A, bulatkan satu jawapan sahaja bagi setiap soalan.', 'For Section A, circle one answer only for each question.']);
  if (st === 'A') L.push(['Bulatkan satu jawapan sahaja bagi setiap soalan.', 'Circle one answer only for each question.']);
  L.push(['Tulis jawapan anda dalam ruang yang disediakan dalam kertas soalan ini.', 'Write your answers in the spaces provided in this question paper.']);
  if (st !== 'A') L.push(['Tunjukkan langkah-langkah penting dalam kerja mengira anda.', 'Show the important steps in your working.']);
  L.push(['Penggunaan kalkulator saintifik dibenarkan.', 'The use of a scientific calculator is permitted.']);
  return L;
}
function kepala(p) {
  const k = p.kepala || {}, st = stOf(p), t = tingOf(p), dw = !!p.dw, d = (x, v) => k[x] != null ? k[x] : v;
  return {
    tajuk: d('tajuk', ''), sekolah: d('sekolah', ''), alamat: d('alamat', ''), mp: d('mp', 'MATEMATIK'), kod: d('kod', st === 'K1' ? '1449/1' : st === 'K2' ? '1449/2' : ''),
    ting: d('ting', dw ? `TINGKATAN ${t} / FORM ${t}` : `TINGKATAN ${t}`), masa: d('masa', st === 'ABC' ? (dw ? '2 jam / 2 hours' : '2 jam') : st === 'K1' ? (dw ? '1 jam 30 minit / 1 hour 30 minutes' : '1 jam 30 minit') : st === 'K2' ? (dw ? '2 jam 30 minit / 2 hours 30 minutes' : '2 jam 30 minit') : ''),
    tarikh: d('tarikh', ''), logo: k.logo || '', nota: d('nota', 'Kertas soalan ini mengandungi ___ halaman bercetak.'), bil: d('bil', ''),
    arahan: k.arahan != null ? String(k.arahan).split('\n').filter(x => x.trim()).map(x => [x, '']) : defAr(st)
  };
}

/* ---------- editor kertas ---------- */
function blank(bhg) {
  if (bhg === 'A') return { bhg: 'A', q: 'Tulis soalan di sini.', pil: ['Pilihan A', 'Pilihan B', 'Pilihan C', 'Pilihan D'], jaw: 'A', m: 1, aras: 'R' };
  if (bhg === 'B') return { bhg: 'B', q: '', parts: [
    { l: '(a)', jenis: 'bp', q: 'Tulis Benar atau Palsu bagi setiap pernyataan.', m: 2, aras: 'R', items: [{ t: 'Pernyataan 1', a: 'Benar' }, { t: 'Pernyataan 2', a: 'Palsu' }] },
    { l: '(b)', jenis: 'isi', q: 'Isi tempat kosong.', m: 2, aras: 'S', items: [{ t: 'Soalan … = __________', a: 'Jawapan' }, { t: 'Soalan … = __________', a: 'Jawapan' }] }] };
  return { bhg: bhg === 'B' ? 'C' : bhg, q: '', parts: ['(a)', '(b)', '(c)'].map((l, i) => ({ l, q: 'Tulis soalan.', m: [3, 3, 4][i], aras: 'RST'[i], sk: 'Skema jawapan' })) };
}
const ce = (path, val, cls, ph) => `<div class="${cls || 'qt'}" contenteditable="true" data-p="${path}"${ph ? ` data-ph="${ph}"` : ''}>${mk(val || '')}</div>`;
/* Edit dwibahasa: kotak BM/BI berselang-seli ikut baris; baris sama = satu kotak (ubah BM dan BI serentak). */
const ceDw = (dw, pq, pe, bm, en, ph) => {
  const pr = dw && en ? pasang(bm, en) : null;
  if (!pr) return ce(pq, bm, 'qt', ph) + cen(dw, pe, en);
  return `<div class="dwg" data-pq="${pq}" data-pe="${pe}">${pr.map(([x, y]) => y
    ? `<div class="qt" contenteditable="true" data-l="b">${mk(x)}</div><div class="qt en" contenteditable="true" data-l="e">${mk(y)}</div>`
    : `<div class="qt sm1" contenteditable="true" data-l="s" title="Baris ini sama dalam BM dan BI">${mk(x)}</div>`).join('')}</div>`;
};
const cen = (dw, path, val) => dw ? ce(path, val, 'qt en', 'Terjemahan BI (boleh kosong)') : '';
const selA = (path, v) => `<select data-p="${path}" aria-label="Aras">${['R', 'S', 'T'].map(a => `<option value="${a}"${v === a ? ' selected' : ''}>${ARAS[a][0]}</option>`).join('')}</select>`;
function eiHTML(row, n, dw) {
  const { e, i: idx, q } = row, own = !!e.custom;
  let h = `<div class="ei" data-i="${idx}"><div class="eh"><span class="n">${n}</span>${own ? `<span class="own">SOALAN SENDIRI · ${BHG[q.bhg][1].toUpperCase()}</span>` : `<span class="tg" style="margin:0">${tags(q).replace(/^<div class="tg">|<\/div>$/g, '')}</span>`}
    <span class="sp"><button class="ck sm" data-mv="${idx},-1" aria-label="Naik">↑</button><button class="ck sm" data-mv="${idx},1" aria-label="Turun">↓</button><button class="ck sm" data-rm="${idx}" aria-label="Buang">×</button></span></div>`;
  h += ceDw(dw, 'q', 'qe', q.q, q.qe, q.bhg === 'A' ? 'Soalan' : 'Maklumat soalan (boleh kosong)') + figH(q.fig);
  if (q.bhg === 'A') {
    h += `<div class="opE qt">${q.pil.map((o, i) => `<div><b>${'ABCD'[i]}</b><span>${ce('pil.' + i, o, 'qt')}${cen(dw, 'pe.' + i, (q.pe || [])[i])}</span></div>`).join('')}</div>
      <div class="sk">Jawapan: <select data-p="jaw" aria-label="Jawapan">${'ABCD'.split('').map(x => `<option${q.jaw === x ? ' selected' : ''}>${x}</option>`).join('')}</select>${own ? ' &nbsp; Aras: ' + selA('aras', q.aras) : ''}</div>`;
  }
  (q.parts || []).forEach(pt => {
    const k = pt._k, P0 = 'parts.' + k + '.';
    h += `<div class="pe"><div class="peh">${ce(P0 + 'l', pt.l, 'pl', '(a)')}
      ${q.bhg === 'B' ? (own ? `<select data-p="${P0}jenis" aria-label="Bentuk">${Object.keys(JENIS).filter(j => j !== 'jadual').map(j => `<option value="${j}"${pt.jenis === j ? ' selected' : ''}>${JENIS[j]}</option>`).join('')}</select>` : `<span class="jn">${JENIS[pt.jenis] || ''}</span>`) : ''}
      <span class="sp">${q.parts.length > 1 ? `<button class="ck sm rp" data-rmp="${idx},${k}" aria-label="Buang bahagian ${esc(pt.l)}" title="Buang bahagian ini daripada kertas">×</button>` : ''}${own ? selA(P0 + 'aras', pt.aras) : `<b class="a${pt.aras}">${ARAS[pt.aras] ? ARAS[pt.aras][0] : ''}</b>`}<input type="number" min="0" max="20" value="${+pt.m || 0}" data-p="${P0}m" aria-label="Markah"> m</span></div>
      ${ceDw(dw, P0 + 'q', P0 + 'qe', pt.q, pt.qe, 'Soalan / arahan')}${figH(pt.fig, pt.big)}${tbl(pt.jadual, dw)}`;
    if (q.bhg === 'B') {
      h += `<div class="itE qt${pt.jenis === 'pad' ? ' pd' : ''}">${(pt.items || []).map((x, j) => `<span class="n">${j + 1}</span><div>${ce(P0 + 'items.' + j + '.t', x.t, 'qt')}${cen(dw, P0 + 'items.' + j + '.te', x.te)}</div>
        ${pt.jenis === 'pad' ? `<div>${ce(P0 + 'kanan.' + j, (pt.kanan || [])[j], 'qt', 'Kanan')}${cen(dw, P0 + 'kanane.' + j, (pt.kanane || [])[j])}</div>` : ''}
        ${ce(P0 + 'items.' + j + '.a', x.a, 'qt ans', pt.jenis === 'tanda' ? '✓ atau kosong' : 'Jawapan')}`).join('')}</div>
        ${own ? `<button class="ck sm" data-additem="${idx},${k}">+ Item</button>` : ''}`;
    } else h += `<div class="sk">Skema:</div>${ce(P0 + 'sk', pt.sk, 'qt ans', 'Skema jawapan')}`;
    h += '</div>';
  });
  if ((e.off || []).length) h += `<button class="ck sm" data-rsp="${idx}" style="margin:6px 6px 0 0">↺ Pulihkan bahagian (${e.off.length})</button>`;
  if (own && q.bhg !== 'A') h += `<button class="ck sm" data-addpart="${idx}" style="margin-top:6px">+ Bahagian soalan</button>`;
  return h + '</div>';
}
function viewEdit() {
  const p = P(), st = stOf(p), dw = !!p.dw, K = kepala(p), k = p.kepala || {};
  const owns = bs => `<div class="addq">${bs.map(b => `<button class="ck sm" data-own="${b}">+ Soalan sendiri · ${BHG[b][1]}</button>`).join('')}</div>`;
  let qs = '';
  if (st === 'kuiz' || st === 'K1') {
    const rows = printable(p);
    qs = `<h2>Soalan <small>${rows.length} soalan · ${rows.reduce((a, x) => a + marksOf(x.q), 0)} markah</small></h2>${rows.map((r, i) => eiHTML(r, i + 1, dw)).join('') || '<p class="hint em">Belum ada soalan.</p>'}${owns(st === 'K1' ? ['A'] : ['A', 'B', 'C'])}`;
  } else sections(p).forEach(({ b, lb, rows }) => {
    qs += `<h2><span class="tg"><span class="b${b}">Bahagian ${lb}</span></span>${BHG[b][1]} <small>${rows.length} soalan · ${rows.reduce((a, x) => a + marksOf(x.q), 0)} markah</small></h2>
      ${rows.map((r, i) => eiHTML(r, i + 1, dw)).join('') || '<p class="hint em">Tiada soalan dalam bahagian ini.</p>'}${owns([b])}`;
  });
  const hid = p.items.length - printable(p).length;
  const fld = (key, lab, ph, cls) => `<label${cls ? ` class="${cls}"` : ''}>${lab}<input data-h="${key}" value="${esc(K[key])}" placeholder="${ph || ''}"></label>`;
  return `<div class="ed"><div class="edtop"><a class="ck sm" href="#/t/${tingOf(P())}">← Bank soalan</a><span class="sp"><button class="ck pri" id="pSoal">🖨 Cetak kertas soalan</button><button class="ck" id="pSkema">🖨 Cetak skema</button><button class="ck" id="wSoal" title="Muat turun kertas soalan sebagai Word (.docx)">⬇ Word soalan</button><button class="ck" id="wSkema" title="Muat turun skema sebagai Word (.docx)">⬇ Word skema</button></span></div>
    <h1 contenteditable="true" id="eNama">${esc(p.nama)}</h1>
    <div class="awas" role="note"><b>⚠ Kertas ini disimpan dalam pelayar komputer ini sahaja.</b> Ia boleh hilang jika data pelayar dipadam, atau tiada jika cikgu buka di komputer lain. Selepas siap, tekan <b>⬇ Word soalan</b> dan <b>⬇ Word skema</b> untuk simpan salinan.</div>
    <div class="set"><div><span class="lb">STRUKTUR</span><span class="seg">${STRT(tingOf(p)).map(s => `<button data-st="${s}" aria-pressed="${st === s}">${STR[s]}</button>`).join('')}</span></div>
      <div><span class="lb">BAHASA</span><button class="chip" id="eDw" aria-pressed="${dw}" style="--c:var(--blue)">${dw ? '✓ ' : ''}Dwibahasa (BM + BI)</button></div></div>
    <details class="hdr"${k.buka === false ? '' : ' open'} id="eKul"><summary>Kulit kertas <small>semua boleh diubah ikut format sekolah</small></summary><div class="hg">
      ${fld('tajuk', 'TAJUK UJIAN', 'UJIAN AKHIR SESI AKADEMIK 2026', 'full')}${fld('sekolah', 'NAMA SEKOLAH', 'SMK …', 'full')}${fld('alamat', 'ALAMAT / DAERAH', '', 'full')}
      <div class="full lg"><span class="lb">LOGO SEKOLAH</span>${K.logo ? `<img src="${K.logo}" alt="Logo sekolah">` : '<span class="hint em">Tiada logo</span>'}
        <label class="ck sm up">${K.logo ? 'Tukar logo' : 'Muat naik logo'}<input type="file" id="eLogo" accept="image/png,image/jpeg,image/webp" hidden></label>${K.logo ? '<button class="ck sm" id="eLogoX">Buang</button>' : ''}</div>
      ${fld('mp', 'MATA PELAJARAN')}${fld('kod', 'KOD', '50')}${fld('ting', 'TINGKATAN')}${fld('masa', 'MASA', '1 jam')}${fld('tarikh', 'TARIKH')}${fld('nota', 'NOTA BAWAH', '', 'full')}${fld('bil', 'BILANGAN MUKA SURAT', 'cth. 12 (kosong = ___)')}
      <label class="full">ARAHAN (satu baris satu arahan)<textarea data-h="arahan" rows="5">${esc(K.arahan.map(a => a[0]).join('\n'))}</textarea>
        <span class="arx">${k.arahan != null ? '<button class="ck sm" id="eArR">↺ Arahan asal</button>' : dw ? 'Arahan asal dicetak dengan terjemahan BI.' : ''}</span></label>
      <div class="full chk"><span class="lb">PAPAR</span>${Object.keys(ON).map(o => `<label><input type="checkbox" data-on="${o}"${onOf(p, o) ? ' checked' : ''}> ${ON[o]}</label>`).join('')}</div></div></details>
    ${hid ? `<p class="hint em">${hid} soalan dalam kertas ini disembunyikan dan tidak dicetak kerana tidak sepadan dengan struktur ${esc(STR[st])}.</p>` : ''}
    ${qs}</div>`;
}

/* ---------- cetak ---------- */
function pemHTML(secs, dw) {
  let rows = '', tot = 0;
  secs.forEach(({ b, lb, pilih1, rows: r }) => {
    if (!r.length) return;
    const ms = r.map(x => marksOf(x.q)), sum = ms.reduce((a, x) => a + x, 0); tot += pilih1 ? Math.max(...ms) : sum;
    if (!b || b === 'A') rows += `<tr><td>${b || ''}</td><td>1 – ${r.length}</td><td>${sum}</td><td></td></tr>`;
    else rows += ms.map((m, i) => `<tr>${i === 0 ? `<td rowspan="${ms.length}">${lb || b}</td>` : ''}<td>${i + 1}</td><td>${m}</td><td></td></tr>`).join('');
  });
  return `<table class="pem"><tr><th colspan="4">${bi(dw, 'Untuk Kegunaan Pemeriksa', 'For Examiner’s Use')}</th></tr>
    <tr><th>${bi(dw, 'Bahagian', 'Section')}</th><th>${bi(dw, 'Soalan', 'Question')}</th><th>${bi(dw, 'Markah Penuh', 'Full Marks')}</th><th>${bi(dw, 'Markah Diperoleh', 'Marks Obtained')}</th></tr>
    ${rows}<tr><th colspan="2">${bi(dw, 'Jumlah', 'Total')}</th><th>${tot}</th><td></td></tr></table>`;
}
/* Nota halaman bercetak: ___ diganti bilangan muka surat jika diisi; baris BI hanya bagi nota asal dalam mod dwibahasa. */
function notaTxt(p) {
  const K = kepala(p), n = String(K.bil || '').trim(), f = t => n ? t.replace(/_{2,}/, n) : t;
  return [f(K.nota), p.dw && (p.kepala || {}).nota == null ? f('This question paper consists of ___ printed pages.') : ''];
}
function coverHTML(p, secs, withSk) {
  const K = kepala(p), dw = !!p.dw, on = k => onOf(p, k);
  let h = `<div class="cv${on('kulit') && !withSk ? ' pg' : ''}">`;
  if (on('logo') && K.logo) h += `<div class="cvL"><img src="${K.logo}" alt="Logo sekolah"></div>`;
  if (K.tajuk) h += `<div class="cvT">${esc(K.tajuk)}</div>`;
  if (K.sekolah) h += `<div class="cvS">${esc(K.sekolah)}</div>`;
  if (K.alamat) h += `<div class="cvA">${esc(K.alamat)}</div>`;
  if (K.ting) h += `<div class="cvS">${esc(K.ting)}</div>`;
  if (on('kotak')) h += `<div class="cvM"><b>${esc(K.mp)}${K.kod ? ' (' + esc(K.kod) + ')' : ''}</b>${K.masa ? `<div>${esc(K.masa)}</div>` : ''}</div>`;
  if (K.tarikh) h += `<div class="cvA">${bi(dw, 'Tarikh', 'Date')}: ${esc(K.tarikh)}</div>`;
  if (withSk) return h + `<div class="cvJ">${bi(dw, 'SKEMA JAWAPAN', 'MARKING SCHEME')}</div></div>`;
  if (on('nama')) h += `<table class="cvN2">${[['Nama', 'Name'], ...(on('kp') ? [['No. Kad Pengenalan', 'Identity Card No.']] : []), ['Kelas', 'Class']].map(r => `<tr><th>${bi(dw, r[0], r[1])}</th><td></td></tr>`).join('')}</table>`;
  if (on('jangan')) h += `<div class="cvJ">JANGAN BUKA KERTAS SOALAN INI SEHINGGA DIBERITAHU${dw ? '<br><i>DO NOT OPEN THIS QUESTION PAPER UNTIL YOU ARE TOLD TO DO SO</i>' : ''}</div>`;
  const ar = on('arahan') && K.arahan.length ? `<div class="ar"><b>${bi(dw, 'ARAHAN', 'INSTRUCTIONS')}:</b><ol>${K.arahan.map(a => `<li>${esc(a[0])}${dw && a[1] ? `<div class="en">${esc(a[1])}</div>` : ''}</li>`).join('')}</ol></div>` : '';
  const pm = on('pem') ? pemHTML(secs, dw) : '';
  if (ar || pm) h += `<div class="cvG${ar && pm ? '' : ' one'}">${ar}${pm}</div>`;
  if (on('nota') && K.nota) { const [nb, ne] = notaTxt(p); h += `<div class="cvN">${esc(nb)}${ne ? `<br><i>${esc(ne)}</i>` : ''}</div>`; }
  return h + '</div>';
}
// SPM Kertas 2: nombor soalan bersambung merentas bahagian (A 1–10, B 11–15, C 16–17)
const noK2 = (secs, b, i) => { let n = 0; for (const s of secs) { if (s.b === b) return n + i + 1; n += s.rows.length; } return i + 1; };
function printPaper(withSk) {
  const p = P(), st = stOf(p), dw = !!p.dw, secs = sections(p).filter(s => s.rows.length);
  if (!secs.length) { toast('Kertas masih kosong'); return; }
  let h = coverHTML(p, secs, withSk), first = true;
  secs.forEach(({ b, lb, pilih1, rows }) => {
    const ms = rows.map(x => marksOf(x.q)), sm = pilih1 ? Math.max(...ms) : ms.reduce((a, x) => a + x, 0);
    if (b) h += `<h3${(st === 'ABC' || st === 'K2') && !first && !withSk ? ' class="nb"' : ''}>${bi(dw, 'Bahagian ' + (lb || b), 'Section ' + (lb || b))} <small>[${sm} ${bi(dw, 'markah', 'marks')}]</small></h3>${pilih1 && !withSk ? `<p class="p1">${bi(dw, 'Jawab mana-mana satu soalan daripada bahagian ini.', 'Answer any one question from this section.')}</p>` : ''}`;
    first = false;
    if (withSk && b === 'A') { h += `<div class="skA">${rows.map((x, i) => `<span>${i + 1}. <b>${esc(x.q.jaw)}</b></span>`).join('')}</div>`; return; }
    rows.forEach((x, i) => {
      h += withSk ? `<div class="pq"><span class="no">${st === 'K2' ? noK2(secs, b, i) : i + 1}.</span><div>${skema(x.q)}</div></div>`
        : `<div class="pq${x.q.bhg === 'A' ? '' : ' lg'}"><span class="no">${st === 'K2' ? noK2(secs, b, i) : i + 1}.</span><div>${body(x.q, { print: true, dw })}</div></div>`;
    });
  });
  if (!withSk && onOf(p, 'tamat')) h += `<div class="end">KERTAS SOALAN TAMAT${dw ? '<br><i>END OF QUESTION PAPER</i>' : ''}</div>`;
  h += `<div class="ft">Dijana dengan Bank Soalan Matematik</div>`;
  const pr = document.getElementById('print'); pr.innerHTML = h;
  pr.className = onOf(p, 'nomsurat') ? (onOf(p, 'kulit') && !withSk ? 'nmk' : 'nm') : '';
  document.body.classList.add('printing');
  setTimeout(() => window.print(), 60);
}

/* ---------- render & ikatan ---------- */
let tt; function toast(m) { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }
const isLight = () => document.documentElement.classList.contains('light');
function head() {
  return `<header class="top"><a class="brand" href="#/"><img class="lgs" src="icons/logo-sekolah.png" width="40" height="40" alt="Logo SMK Rantau Panjang"><b>Bank<span>Soalan</span></b><small>Matematik KSSM</small></a>
    <button class="ck sq" id="mode" aria-label="${isLight() ? 'Tukar ke mod gelap' : 'Tukar ke mod cerah'}">${isLight() ? '☾' : '☀'}</button></header>`;
}
let route = () => { const h = location.hash, m = h.match(/^#\/t\/([123])/); return h.startsWith('#/kertas') ? 'kertas' : m ? +m[1] : 'utama'; };
function render(keep) {
  const y = keep ? window.scrollY : 0, r = route(), ed = r === 'kertas';
  if (r === 'utama') {
    app.innerHTML = viewUtama();
    document.title = 'Bank Soalan Matematik Tingkatan 1–3 (UASA)';
    window.scrollTo(0, y);
    return;
  }
  if (!ed) ST.t = r;
  app.innerHTML = head() + `<main class="wrap">${ed ? viewEdit() : viewBank()}</main>`;
  document.title = ed ? P().nama + ' · Bank Soalan' : `Tingkatan ${ST.t} · Bank Soalan Matematik`;
  bind(ed);
  window.scrollTo(0, y);
}
let togMode = () => { const l = !isLight(); document.documentElement.classList.toggle('light', l); try { localStorage.setItem('mathmotion-mode', l ? 'cerah' : 'gelap'); } catch (e) {} render(true); };

/* ---------- laman utama: pilih tingkatan ---------- */
function viewUtama() {
  return `<main class="wrap lp">
    <section class="lph"><img src="icons/logo-sekolah.png" width="140" height="133" alt="Logo SMK Rantau Panjang">
      <p class="lps1">SMK RANTAU PANJANG</p><h1>BANK SOALAN MATEMATIK</h1></section>
    <section class="lpk lpcg" aria-label="Cara guna"><h2>CARA GUNA</h2>
      <ol class="lps"><li><b>1</b><span>Tekan <i>Masuk</i>, kemudian pilih Tingkatan 1, 2 atau 3.</span></li>
        <li><b>2</b><span>Tapis soalan ikut bab, bahagian atau aras.</span></li>
        <li><b>3</b><span>Tekan <i>+ Tambah</i> pada soalan yang dikehendaki. Semak nisbah aras 5 : 3 : 2 dalam panel Kertas saya.</span></li>
        <li><b>4</b><span>Tekan <i>Susun, edit &amp; cetak</i>. Cetak kertas, dan muat turun Word sebagai simpanan.</span></li></ol></section>
    <a class="ck pri lpm" href="#/t/1">Masuk</a>
    <footer class="lpf">Untuk kegunaan guru · Cikgu Khairul Ikhwan bin Idris · SMK Rantau Panjang, Klang</footer>
  </main>`;
}
function bind(ed) {
  document.getElementById('mode').onclick = togMode;
  if (ed) return bindEdit();
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { if (ST.t !== +b.dataset.t) ST.bab = []; location.hash = '#/t/' + b.dataset.t; });
  app.querySelectorAll('[data-bab]').forEach(c => c.onchange = () => { const n = +c.dataset.bab; ST.bab = c.checked ? ST.bab.concat(n) : ST.bab.filter(x => x !== n); render(true); });
  document.getElementById('fDw').onchange = e => { ST.dw = e.target.checked; render(true); };
  document.getElementById('fClr').onclick = () => { Object.assign(ST, { bab: [], bhg: {}, aras: {} }); render(true); };
  app.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const [k, v] = b.dataset.rm.split(':');
    if (k === 'bab') ST.bab = ST.bab.filter(x => x !== +v); else ST[k][v] = false; render(true); });
  app.querySelectorAll('[data-rmi]').forEach(b => b.onclick = () => { P().items.splice(+b.dataset.rmi, 1); save(); render(true); });
  app.querySelectorAll('[data-bhg]').forEach(b => b.onclick = () => { ST.bhg[b.dataset.bhg] = !ST.bhg[b.dataset.bhg];
    if (['X', 'Y', 'Z'].includes(b.dataset.bhg) && !['X', 'Y', 'Z'].some(k => ST.bhg[k])) ST.bhg.X = ST.bhg.Y = ST.bhg.Z = false; render(true); });
  // Kertas 2: pilih = semua bahagian A/B/C; tekan lagi = buang
  app.querySelectorAll('[data-kt2]').forEach(b => b.onclick = () => { const on = !['X', 'Y', 'Z'].some(k => ST.bhg[k]); ST.bhg.X = ST.bhg.Y = ST.bhg.Z = on; render(true); });
  app.querySelectorAll('[data-aras]').forEach(b => b.onclick = () => { ST.aras[b.dataset.aras] = !ST.aras[b.dataset.aras]; render(true); });
  app.querySelectorAll('[data-ans]').forEach(b => b.onclick = () => { const id = b.dataset.ans; ST.open[id] = !ST.open[id]; b.closest('.q').querySelector('.an').classList.toggle('on', ST.open[id]); });
  const ks = app.querySelector('.kp .ks'); if (ks) { ks.scrollTop = ST.ksTop || 0; ST.ksTop = ks.scrollTop; ks.onscroll = () => { ST.ksTop = ks.scrollTop; }; }
  app.querySelectorAll('[data-lapor]').forEach(b => b.onclick = () => lapor(b.dataset.lapor));
  app.querySelectorAll('[data-add]').forEach(b => b.onclick = () => {
    const id = b.dataset.add, p = P(), i = p.items.findIndex(e => e.ref === id);
    if (i >= 0) p.items.splice(i, 1);
    else { if (!p.items.length) { const bq = BYID[id]; p.st = SPM(bq.t) ? (bq.bhg === 'A' ? 'K1' : 'K2') : (STRT(1).includes(p.st) ? p.st : 'ABC'); } p.items.push({ ref: id }); ST.ksTop = 1e9; if (stOf(p) === 'A' && BYID[id].bhg !== 'A') toast('Ditambah, tetapi kertas ini Bahagian A sahaja: soalan ini tidak dicetak'); }
    save(); render(true);
  });
  document.getElementById('kAm').onclick = e => { e.preventDefault(); amaran(true); };
  document.getElementById('kSel').onchange = e => { D.cur = e.target.value; save(); render(true); };
  document.getElementById('kNew').onclick = () => { const np = newPaper(D.papers.length + 1); D.papers.push(np); D.cur = np.id; save(); render(true); };
  document.getElementById('kRen').onclick = () => { const n = prompt('Nama kertas:', P().nama); if (n && n.trim()) { P().nama = n.trim().slice(0, 60); save(); render(true); } };
  document.getElementById('kDel').onclick = () => {
    if (!confirm(`Padam "${P().nama}"? Tindakan ini tidak boleh dibatalkan.`)) return;
    D.papers = D.papers.filter(p => p.id !== D.cur); if (!D.papers.length) D.papers.push(newPaper(1));
    D.cur = D.papers[0].id; save(); render(true);
  };
}
// teks bersih daripada kotak sunting → kekalkan penanda FR/VC/RT/CH
function plain(el) {
  const c = el.cloneNode(true);
  c.querySelectorAll('.vc').forEach(v => { const s = v.querySelectorAll('.fr>span'); v.replaceWith(`VC(${s[0] ? s[0].innerHTML : ''}|${s[1] ? s[1].innerHTML : ''})`); });
  c.querySelectorAll('.fr').forEach(f => { const s = f.children; f.replaceWith(`FR(${s[0] ? s[0].innerHTML : ''}|${s[1] ? s[1].innerHTML : ''})`); });
  c.querySelectorAll('.rt').forEach(r => { const s = r.querySelector('span'); r.replaceWith(`RT(${s ? s.innerHTML : ''})`); });
  c.querySelectorAll('.ch').forEach(h => h.replaceWith(`CH(${[...h.children].map(s => s.innerHTML).join('|')})`));
  return c.innerHTML.replace(/<div>/g, '<br>').replace(/<\/div>/g, '').replace(/&nbsp;/g, ' ').replace(/<(?!\/?(i|b|sub|sup|br)\b)[^>]*>/g, '').replace(/^(<br>)+|(<br>)+$/g, '').trim();
}
function bindEdit() {
  const p = P();
  p.kepala = p.kepala || {};
  document.getElementById('eNama').onblur = e => { const n = e.target.textContent.trim(); if (n) { p.nama = n.slice(0, 60); save(); } };
  app.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { p.st = b.dataset.st; save(); render(true); });
  document.getElementById('eDw').onclick = () => { p.dw = !p.dw; save(); render(true); };
  document.getElementById('eKul').ontoggle = e => { p.kepala.buka = e.target.open; save(); };
  app.querySelectorAll('[data-h]').forEach(inp => inp.oninput = () => { p.kepala[inp.dataset.h] = inp.value; save(); });
  const lg = document.getElementById('eLogo');
  if (lg) lg.onchange = () => {
    const f = lg.files[0]; if (!f) return;
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => {
      const k = Math.min(1, 360 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      p.kepala.logo = c.toDataURL('image/png'); save(); render(true);
    };
    img.onerror = () => toast('Fail gambar tidak dapat dibaca');
    img.src = url;
  };
  const lgX = document.getElementById('eLogoX'); if (lgX) lgX.onclick = () => { delete p.kepala.logo; save(); render(true); };
  const arR = document.getElementById('eArR'); if (arR) arR.onclick = ev => { ev.preventDefault(); delete p.kepala.arahan; save(); render(true); };
  app.querySelectorAll('[data-on]').forEach(c => c.onchange = () => { p.kepala.on = p.kepala.on || {}; p.kepala.on[c.dataset.on] = c.checked; save(); });
  app.querySelectorAll('.ei').forEach(box => {
    const e = p.items[+box.dataset.i];
    box.querySelectorAll('[data-p]').forEach(f => {
      const path = f.dataset.p, isIn = f.tagName === 'INPUT' || f.tagName === 'SELECT';
      f[isIn ? 'onchange' : 'onblur'] = () => {
        const v = f.tagName === 'INPUT' ? +f.value : f.tagName === 'SELECT' ? f.value : plain(f);
        if (e.custom) setPath(e.custom, path, v); else { e.ed = e.ed || {}; e.ed[path] = v; }
        save(); if (isIn) render(true);
      };
    });
    box.querySelectorAll('.dwg').forEach(g => g.querySelectorAll('[data-l]').forEach(f => f.onblur = () => {
      const bm = [], en = [];
      g.querySelectorAll('[data-l]').forEach(x => { const v = plain(x), l = x.dataset.l; if (l !== 'e') bm.push(v); if (l !== 'b') en.push(v); });
      const put = (path, v) => { if (e.custom) setPath(e.custom, path, v); else { e.ed = e.ed || {}; e.ed[path] = v; } };
      put(g.dataset.pq, bm.join('<br>')); put(g.dataset.pe, en.join('<br>')); save();
    }));
  });
  app.querySelectorAll('[data-mv]').forEach(b => b.onclick = () => {
    const [i, d] = b.dataset.mv.split(',').map(Number), kuiz = stOf(p) === 'kuiz', bh = resolve(p.items[i]).bhg;
    let j = i + d;
    while (j >= 0 && j < p.items.length && (!resolve(p.items[j]) || (!kuiz && resolve(p.items[j]).bhg !== bh))) j += d;
    if (j < 0 || j >= p.items.length) return;
    [p.items[i], p.items[j]] = [p.items[j], p.items[i]]; save(); render(true);
  });
  app.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { p.items.splice(+b.dataset.rm, 1); save(); render(true); });
  app.querySelectorAll('[data-own]').forEach(b => b.onclick = () => { p.items.push({ custom: blank(b.dataset.own) }); save(); render(true); });
  app.querySelectorAll('[data-rmp]').forEach(b => b.onclick = () => {
    const [i, k] = b.dataset.rmp.split(',').map(Number), e = p.items[i];
    e.off = (e.off || []).concat(k); save(); render(true);
  });
  app.querySelectorAll('[data-rsp]').forEach(b => b.onclick = () => { delete p.items[+b.dataset.rsp].off; save(); render(true); });
  app.querySelectorAll('[data-addpart]').forEach(b => b.onclick = () => {
    const c = norm(p.items[+b.dataset.addpart].custom), L = '(' + 'abcdefghij'[c.parts.length] + ')';
    c.parts.push(c.bhg === 'B' ? { l: L, jenis: 'isi', q: 'Arahan', m: 1, aras: 'R', items: [{ t: 'Soalan', a: 'Jawapan' }] } : { l: L, q: 'Tulis soalan.', m: 2, aras: 'S', sk: 'Skema jawapan' });
    save(); render(true);
  });
  app.querySelectorAll('[data-additem]').forEach(b => b.onclick = () => {
    const [i, k] = b.dataset.additem.split(',').map(Number), pt = norm(p.items[i].custom).parts[k];
    pt.items.push({ t: 'Item baharu', a: '' }); if (pt.jenis === 'pad') (pt.kanan = pt.kanan || []).push('');
    save(); render(true);
  });
  document.getElementById('pSoal').onclick = () => printPaper(false);
  document.getElementById('pSkema').onclick = () => printPaper(true);
  document.getElementById('wSoal').onclick = () => wordDownload(false);
  document.getElementById('wSkema').onclick = () => wordDownload(true);
}
/* ---------- muat turun Word: pustaka dimuat hanya bila perlu ---------- */
const loadJS = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src + '?v=' + (window.BSV || ''); s.onload = ok; s.onerror = no; document.head.appendChild(s); });
let wBusy = false;
async function wordDownload(withSk) {
  if (wBusy) return; wBusy = true;
  try {
    if (typeof window.wordBuild !== 'function') { toast('Menyediakan fail Word…'); await loadJS('../lib/docx.js'); await loadJS('word.js'); }
    await window.wordBuild(withSk);
  } catch (e) { console.error(e); toast('Gagal menjana fail Word. Semak sambungan internet dan cuba lagi.'); }
  wBusy = false;
}
/* ---------- amaran kali pertama ---------- */
/* ---------- lapor soalan bermasalah (emel) ---------- */
const EMEL = 'ekwanbiz@gmail.com';
const MASALAH = ['Jawapan/skema salah', 'Soalan salah/typo', 'Rajah salah', 'Lain-lain'];
function lapor(id) {
  const q = BYID[id]; if (!q) return;
  const bs = babsOf(q), t = q.t || ST.t;
  const m = document.createElement('div');
  m.className = 'mdl'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'lpT');
  m.innerHTML = `<div class="mbx lpb"><h2 id="lpT">Lapor soalan</h2>
    <p class="hint">${esc(id)} · Tingkatan ${t} · Bahagian ${q.bhg}${bs.length ? ' · Bab ' + bs.join(', ') : ''}</p>
    <fieldset><legend>Jenis masalah</legend>${MASALAH.map((x, i) => `<label><input type="radio" name="lpJ" value="${esc(x)}"${i ? '' : ' checked'}> ${esc(x)}</label>`).join('')}</fieldset>
    <label for="lpC">Catatan (tidak wajib)</label><textarea id="lpC" rows="3" placeholder="cth. jawapan sepatutnya C, bukan B"></textarea>
    <label for="lpN">Nama guru (tidak wajib)</label><input id="lpN" autocomplete="name">
    <div class="mft"><button class="ck" id="lpX">Batal</button><button class="ck" id="lpM">Aplikasi emel lain</button><button class="ck pri" id="lpG">Hantar melalui Gmail</button></div></div>`;
  document.body.appendChild(m);
  try { m.querySelector('#lpN').value = localStorage.getItem('banksoalan-nama') || ''; } catch (e) {}
  const isi = () => {
    const j = m.querySelector('[name=lpJ]:checked').value, c = m.querySelector('#lpC').value.trim(), n = m.querySelector('#lpN').value.trim();
    try { localStorage.setItem('banksoalan-nama', n); } catch (e) {}
    const su = `[Bank Soalan] Laporan ${id} · ${j}`;
    const body = `ID soalan: ${id}\nTingkatan: ${t}\nBahagian: ${q.bhg}\nBab: ${bs.map(b => b + ' ' + (BAB[t][b - 1] || '')).join(', ') || '-'}\nJenis masalah: ${j}\nCatatan: ${c || '-'}\nNama guru: ${n || '-'}\n`;
    return { su, body };
  };
  const tutup = () => m.remove();
  m.querySelector('#lpX').onclick = tutup;
  m.querySelector('#lpG').onclick = () => { const { su, body } = isi();
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${EMEL}&su=${encodeURIComponent(su)}&body=${encodeURIComponent(body)}`, '_blank', 'noopener'); tutup(); toast('Gmail dibuka. Tekan Hantar di Gmail.'); };
  m.querySelector('#lpM').onclick = () => { const { su, body } = isi();
    location.href = `mailto:${EMEL}?subject=${encodeURIComponent(su)}&body=${encodeURIComponent(body)}`; tutup(); };
  m.onkeydown = e => { if (e.key === 'Escape') tutup(); };
  m.onclick = e => { if (e.target === m) tutup(); };
  m.querySelector('[name=lpJ]').focus();
}
function amaran() {
  const m = document.createElement('div');
  m.className = 'mdl'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'amT');
  m.innerHTML = `<div class="mbx"><h2 id="amT">Sebelum mula</h2>
    <h3>⚠ Kertas disimpan dalam pelayar ini sahaja</h3>
    <p>Kertas dan soalan yang cikgu susun atau tulis disimpan dalam pelayar komputer ini, bukan dalam akaun. Kerja cikgu boleh <b>hilang</b> jika:</p>
    <ul><li>sejarah atau data pelayar dipadam</li><li>cikgu guna komputer atau pelayar lain</li><li>cikgu guna mod inkognito</li></ul>
    <p>Muat turun fail <b>Word</b> sebagai simpanan selepas siap menyusun.</p>
    <div class="mft"><button class="ck pri" id="amGo">Tutup</button></div></div>`;
  document.body.appendChild(m);
  const go = m.querySelector('#amGo'); go.focus();
  go.onclick = () => m.remove();
  m.onkeydown = e => { if (e.key === 'Escape') m.remove(); };
}
// Bila dibuka dalam Google Sites (iframe): butang buka app dalam tab penuh
let dlmFrame = false; try { dlmFrame = window.self !== window.top; } catch (e) { dlmFrame = true; }
function bukaPenuh() {
  if (!dlmFrame) return;
  let a = document.getElementById('bpf');
  if (!a) { a = document.createElement('a'); a.id = 'bpf'; a.className = 'ck sm bpf'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Buka penuh ↗'; a.title = 'Buka app dalam tab baharu (skrin penuh)'; document.body.appendChild(a); }
  a.href = location.href;
}
window.addEventListener('hashchange', () => { render(); bukaPenuh(); });
window.addEventListener('afterprint', () => document.body.classList.remove('printing'));
load(); bukaPenuh();

'use strict';
/* =================== PRATONTON REKA BENTUK BAHARU (Dis 2026) ===================
   Dimuat selepas bank.js. Menggantikan: kepala, halaman utama, kaki halaman, tab T1–T5,
   gerbang login (1 ID + kata laluan), dan halaman Bina pantas (#/bina). */

const LOGO = (w, alt) => `<svg width="${w}" height="${w}" viewBox="0 0 64 64" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'}><rect x="14" y="10" width="36" height="44" rx="7" fill="#14B8A6" transform="rotate(-14 32 32)"/><rect x="14" y="10" width="36" height="44" rx="7" fill="#FFC23C" transform="rotate(8 32 32)"/><rect x="14" y="10" width="36" height="44" rx="7" fill="#4F46E5"/><path d="M21 23h10M26 18v10M36 23h7M21 37h22M21 44h14" stroke="#fff" stroke-width="3.6" stroke-linecap="round" fill="none"/></svg>`;
const TGL = `<svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="120" fill="#2AABEE"/><path fill="#fff" d="M54.3 118.8c35-15.2 58.3-25.3 70-30.2 33.3-13.9 40.3-16.3 44.8-16.4 1 0 3.2.2 4.7 1.4 1.2 1 1.5 2.3 1.7 3.3.2 1 .4 3.1.2 4.7-1.8 19-9.6 65.1-13.6 86.3-1.7 9-5 12-8.2 12.3-7 .6-12.3-4.6-19-9-10.6-6.9-16.5-11.2-26.8-18-11.9-7.8-4.2-12.1 2.6-19.1 1.8-1.8 32.5-29.8 33.1-32.3.1-.3.1-1.5-.6-2.1-.7-.6-1.7-.4-2.5-.2-1.1.2-17.9 11.4-50.6 33.5-4.8 3.3-9.1 4.9-13 4.8-4.3-.1-12.5-2.4-18.7-4.4-7.5-2.4-13.5-3.7-13-7.9.3-2.2 3.3-4.4 8.9-6.7z"/></svg>`;
const KILAT = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>';
const TWARNA = { 1: '#0F8C7E', 2: '#4F46E5', 3: '#D9432A', 4: '#B45309', 5: '#7C3AED' };
const ADA = t => t >= 1 && t <= 5;
// Bilangan soalan dikira ikut bahagian kecil: B/C yang ada (a)(b)(c) dikira satu-satu
const kiraKecil = t => (DATA[t] || []).reduce((n, q) => n + (q.bhg !== 'A' && q.parts ? q.parts.length : 1), 0);
const nombor = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');

/* ---------- login: satu akaun dikongsi ---------- */
const MASUK_KEY = 'bs-pratonton-masuk';
const MASUK_HASH = '26d0bcd33f112cef3f8eb8be0c797b917bf4699bc982f7c2bee41f0933c25212';
const sudahMasuk = () => { try { return localStorage.getItem(MASUK_KEY) === MASUK_HASH; } catch (e) { return false; } };
async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function viewLogin() {
  return `<main class="lgn"><form class="lgf" id="lgF" novalidate>
    <div class="lgh">${LOGO(88, 'Logo Bank Soalan')}<h1>Bank <span>Soalan</span></h1><p>Matematik Tingkatan 1–5 · Untuk guru</p></div>
    <label for="lgId">ID</label><input id="lgId" autocomplete="username" required>
    <label for="lgPw">Kata laluan</label>
    <div class="pw"><input id="lgPw" type="password" autocomplete="current-password" required><button type="button" id="lgEye" aria-label="Tunjuk kata laluan" aria-pressed="false"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div>
    <p class="lge" id="lgErr" role="alert"></p>
    <button class="ck pri lgb" type="submit">Masuk</button>
    <p class="lgt">Belum ada ID? <a href="https://t.me/cgikhwann" target="_blank" rel="noopener">Hubungi Cikgu Ikhwan di Telegram →</a></p>
  </form>${kaki()}</main>`;
}
function bindLogin() {
  const f = document.getElementById('lgF'), pw = document.getElementById('lgPw'), eye = document.getElementById('lgEye'), err = document.getElementById('lgErr');
  document.getElementById('lgId').focus();
  eye.onclick = () => { const on = pw.type === 'password'; pw.type = on ? 'text' : 'password'; eye.setAttribute('aria-pressed', on); eye.setAttribute('aria-label', on ? 'Sorok kata laluan' : 'Tunjuk kata laluan'); };
  f.onsubmit = async e => {
    e.preventDefault();
    const id = document.getElementById('lgId').value.trim().toLowerCase();
    if (!id || !pw.value) { err.textContent = 'Isi ID dan kata laluan.'; return; }
    let h = ''; try { h = await sha(id + ':' + pw.value); } catch (x) { err.textContent = 'Pelayar ini tidak menyokong log masuk. Cuba Chrome atau Edge.'; return; }
    if (h !== MASUK_HASH) { err.textContent = 'ID atau kata laluan salah.'; pw.select(); return; }
    try { localStorage.setItem(MASUK_KEY, h); } catch (x) {}
    render();
  };
}
function keluar() { try { localStorage.removeItem(MASUK_KEY); } catch (e) {} location.hash = '#/'; render(); }

/* ---------- kepala & kaki ---------- */
head = function () {
  return `<header class="top"><a class="brand" href="#/">${LOGO(64)}<b>Bank <span>Soalan</span></b></a>
    <span class="sp"></span>
    <button class="ck sq" id="mode" aria-label="${isLight() ? 'Tukar ke mod gelap' : 'Tukar ke mod cerah'}">${isLight() ? '☾' : '☀'}</button>
    <button class="ck sm" id="keluar">Keluar</button></header>`;
};
function kaki() {
  return `<footer class="kk"><span>© 2026 Bank Soalan · Hak cipta terpelihara</span><span>Cikgu Ikhwan</span><b>Percuma untuk guru · Dilarang dijual</b></footer>`;
}
function bindHead() {
  const m = document.getElementById('mode'); if (m) m.onclick = togMode;
  const k = document.getElementById('keluar'); if (k) k.onclick = keluar;
}
const _bind = bind;
bind = function (ed) { bindHead(); return _bind(ed); };
togMode = () => { const l = !isLight(); document.documentElement.classList.toggle('light', l); try { localStorage.setItem('bs-pratonton-mode', l ? 'cerah' : 'gelap'); } catch (e) {} render(true); };

/* ---------- tab tingkatan T1–T5 ---------- */
function tabsT() {
  return `<div class="tabs" role="tablist">${[1, 2, 3, 4, 5].map(t => `<button role="tab" data-t="${t}" aria-selected="${ST.t === t}" style="--tc:${TWARNA[t]}"><b>${t}</b><small>${SPM(t) ? 'TING · SPM' : 'TINGKATAN'}</small></button>`).join('')}
    <span class="sp"></span><a class="ck bpbtn" href="#/bina">${KILAT} Bina pantas</a><a class="ck pri tsc" href="#/kertas">Susun, edit &amp; cetak (${P().items.length})</a></div>`;
}
const _viewBank = viewBank;
viewBank = function () { return _viewBank().replace(/^<div class="tabs" role="tablist">[\s\S]*?<\/a><\/div>/, tabsT()); };
function viewSoon(t) {
  return tabsT() + `<div class="soon"><b>Tingkatan ${t} · Akan datang</b><p>Tingkatan 4 dan 5 guna format SPM: Kertas 1 dan Kertas 2 dalam sesi berasingan. Soalan akan ditambah bila format dan kertas contoh sedia.</p><a class="ck" href="#/t/1">← Kembali ke Tingkatan 1</a></div>`;
}

/* ---------- halaman utama ---------- */
viewUtama = function () {
  const kad = [1, 2, 3, 4, 5].map(t => `<a class="tk on" href="#/t/${t}" style="--tc:${TWARNA[t]}"><b>${t}</b><span><b>Tingkatan ${t}</b><small>${nombor(kiraKecil(t))} soalan · format ${SPM(t) ? 'SPM' : 'UASA'}</small></span><i aria-hidden="true">→</i></a>`).join('');
  const jum = [1, 2, 3, 4, 5].reduce((a, t) => a + kiraKecil(t), 0);
  return `<main class="wrap lp2">
    <section class="hero">
      <div class="hl">${LOGO(64, 'Logo Bank Soalan')}<span class="ey">UASA &amp; SPM · KSSM</span>
        <h1>Bank Soalan <span>Matematik</span></h1>
        <p>Pilih soalan Tingkatan 1 hingga 5, susun kertas sendiri, kemudian cetak atau muat turun Word bersama skema.</p>
        <div class="pl"><span>${nombor(jum)} soalan</span><span>Bahagian A, B, C</span><span>BM + BI</span></div></div>
      <div class="hr"><span class="hk">Pilih tingkatan untuk mula</span>${kad}
        <a class="bpb" href="#/bina">${KILAT}<span>Bina pantas</span><small>Kertas rawak, aras 5:3:2</small></a></div>
    </section>
    <section aria-label="Cara guna"><h2 class="h2">Cara guna</h2>
      <ol class="cg"><li style="--c:#14B8A6"><b>LANGKAH 1</b><span>Pilih tingkatan. Atau tekan <i>Bina pantas</i> untuk kertas siap.</span></li>
        <li style="--c:#FFC23C"><b>LANGKAH 2</b><span>Tapis soalan ikut bab, bahagian atau aras.</span></li>
        <li style="--c:#4F46E5"><b>LANGKAH 3</b><span>Tekan <i>+ Tambah</i>. Semak nisbah aras 5 : 3 : 2 dalam panel Kertas saya.</span></li>
        <li style="--c:#F0553A"><b>LANGKAH 4</b><span>Tekan <i>Susun, edit &amp; cetak</i>. Cetak, dan muat turun Word sebagai simpanan.</span></li></ol></section>
    <footer class="milik"><div class="mk"><a class="tgk" href="https://t.me/cgikhwann" target="_blank" rel="noopener" aria-label="Komuniti Telegram Cg. Ikhwan">${TGL}</a>
      <div><b class="mn">Bank <span>Soalan</span></b><span class="mp">Cikgu Ikhwan</span><a class="tgt" href="https://t.me/cgikhwann" target="_blank" rel="noopener">Sertai komuniti di Telegram →</a></div></div>
      <p class="mc">© 2026 Bank Soalan · <span>Hak cipta terpelihara</span></p><p class="mc mj">Percuma untuk guru · Dilarang dijual</p></footer>
    <p class="kk2"><button class="ck sm" id="keluar">Keluar</button></p>
  </main>`;
};

/* ---------- Bina pantas ---------- */
const BP = { t: 1, babs: [1], st: 'ABC', n: 20, res: null, msg: '' };
const BPST = { ABC: ['UASA penuh', 'A 20 · B 5 · C 6 · 100 markah'], A: ['Bahagian A sahaja', 'Objektif, pilih bilangan'], kuiz: ['Kuiz', 'Campur A dan B, tanpa bahagian'],
  K1: ['Kertas 1', 'Objektif, pilih bilangan · 1 j 30 min'], K2: ['Kertas 2', 'A 10 · B 5 · C 2 (jawab 1) · 2 j 30 min'], K12: ['Kertas 1 + Kertas 2', 'Dua kertas berasingan, sesi berbeza'] };
const BPJ = t => SPM(t) ? ['K1', 'K2', 'K12'] : ['ABC', 'A', 'kuiz'];
const BPKUMP = (st, n) => st === 'ABC' ? [['A', 20], ['B', 5], ['C', 6]] : st === 'K2' ? [['X', 10], ['Y', 5], ['Z', 2]] : st === 'kuiz' ? [['AB', n]] : [['A', n]];
const QC = {}; const RQ = id => QC[id] || (QC[id] = resolve({ ref: id }));
function skor(sel) {
  const a = { R: 0, S: 0, T: 0 }; sel.forEach(q => { const m = arasMarks(RQ(q.id)); a.R += m.R; a.S += m.S; a.T += m.T; });
  const t = a.R + a.S + a.T || 1;
  return Math.abs(a.R / t - .5) + Math.abs(a.S / t - .3) + Math.abs(a.T / t - .2);
}
function sampel(arr, k) { const c = arr.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c.slice(0, k); }
function binaPilih(st) {
  const pool = DATA[BP.t].filter(q => babsOf(q).some(b => BP.babs.includes(b)));
  const kump = BPKUMP(st, BP.n).map(([b, k]) => ({ b, k, pool: pool.filter(q => b === 'AB' ? q.bhg === 'A' || q.bhg === 'B' : q.bhg === b) }));
  const kurang = kump.filter(g => g.pool.length < g.k);
  const nm = b => b === 'AB' ? 'A dan B' : SPM(BP.t) ? (b === 'A' ? 'Kertas 1' : 'Kertas 2 ' + BHG[b][3].replace('K2 · ', 'Bahagian ')) : 'Bahagian ' + b;
  if (kurang.length) return { err: `Soalan tidak cukup dalam bab dipilih: ${kurang.map(g => `${nm(g.b)} perlu ${g.k}, ada ${g.pool.length}`).join('; ')}. Tambah bab lain${SPM(BP.t) ? ' atau kurangkan bilangan soalan' : ''}.` };
  kump.forEach(g => { g.sel = sampel(g.pool, g.k); });
  const semua = () => kump.flatMap(g => g.sel);
  let best = skor(semua());
  for (let it = 0; it < 2500 && best > 0.001; it++) {
    const g = kump[Math.floor(Math.random() * kump.length)];
    const luar = g.pool.filter(q => !g.sel.includes(q)); if (!luar.length) continue;
    const i = Math.floor(Math.random() * g.sel.length), lama = g.sel[i];
    g.sel[i] = luar[Math.floor(Math.random() * luar.length)];
    const s = skor(semua());
    if (s <= best) best = s; else g.sel[i] = lama;
  }
  const urut = { A: 0, B: 1, C: 2, X: 3, Y: 4, Z: 5 }, ar = q => { const a = arasSet(RQ(q.id)); return a.includes('R') ? 0 : a.includes('S') ? 1 : 2; };
  return { items: semua().sort((x, y) => urut[x.bhg] - urut[y.bhg] || ar(x) - ar(y) || babsOf(x)[0] - babsOf(y)[0]).map(q => ({ ref: q.id })) };
}
function bina(semula) {
  const sts = BP.st === 'K12' ? ['K1', 'K2'] : [BP.st];
  const rs = sts.map(binaPilih), bad = rs.find(r => r.err);
  if (bad) { BP.msg = bad.err; if (!semula) BP.res = null; return render(true); }
  BP.msg = '';
  const lama = semula && BP.res ? BP.res.map(id => D.papers.find(x => x.id === id)) : [];
  const bab = BP.babs.slice().sort((a, b) => a - b).join(', ');
  BP.res = sts.map((st, i) => {
    let p = lama[i];
    if (!p) { p = newPaper(D.papers.length + 1); p.id += i; D.papers.push(p); }
    p.nama = `Bina pantas · T${BP.t}${SPM(BP.t) ? ' · ' + STR[st].replace('SPM ', '') : ''} · Bab ${bab}`.slice(0, 60);
    p.st = st; p.items = rs[i].items; return p.id;
  });
  D.cur = BP.res[0]; save();
  render(true); toast(semula ? 'Soalan dirawak semula' : sts.length > 1 ? '2 kertas berasingan dibina' : 'Kertas baharu dibina');
}
function viewBina() {
  const t = BP.t, babs = BAB[t] || [];
  const ps = (BP.res || []).map(id => D.papers.find(x => x.id === id)).filter(Boolean);
  let hasil = `<div class="bpx"><b>Belum dibina</b><span>Pilih tingkatan, bab dan jenis kertas, kemudian tekan Bina kertas.</span></div>`;
  if (ps.length) {
    const kad = p => { const s = paperStats(p), tot = s.R + s.S + s.T || 1, pc = k => Math.round(s[k] / tot * 100);
      const pecah = p.st === 'ABC' ? ` · A ${s.A} · B ${s.B} · C ${s.C}` : p.st === 'K2' ? ` · A ${s.X} · B ${s.Y} · C ${s.Z}` : '';
      return `<div class="bpk2"><b>${esc(p.nama)}</b><span>${p.items.length} soalan · ${s.m} markah${pecah}</span>${ps.length > 1 ? `<a class="ck sm" href="#/kertas" data-kp="${p.id}">Susun &amp; cetak →</a>` : ''}</div>
      ${['R', 'S', 'T'].map(k => { const d = pc(k) - SAS[k], ok = Math.abs(d) <= 5;
        return `<div class="bar2"><div><span>${ARAS[k][0]} (${SAS[k]}%)</span><b>${pc(k)}%</b><em class="${ok ? 'ok' : 'no'}">${ok ? '✓ OK' : d > 0 ? 'lebih' : 'kurang'}</em></div><i><i style="width:${pc(k)}%;background:${ARAS[k][1]}"></i></i></div>`; }).join('')}`; };
    hasil = `<h2>${ps.length > 1 ? '2 kertas sedia' : 'Kertas sedia'}</h2>${ps.map(kad).join('')}
      <div class="bpa"><button class="ck" id="bpUlang">↻ Rawak semula</button>${ps.length > 1 ? '' : '<a class="ck pri" href="#/kertas">Susun &amp; cetak →</a>'}</div>
      <p class="hint">${ps.length > 1 ? 'Disimpan sebagai 2 kertas berasingan dalam Kertas saya. Setiap satu dicetak sendiri.' : 'Disimpan sebagai kertas baharu dalam Kertas saya. Kertas lama tidak diganti.'}</p>`;
  }
  return `<div class="bp"><div class="bph"><h1>Bina pantas</h1><p>Pilih tingkatan dan bab. Soalan dipilih secara rawak, tetapi nisbah aras Rendah : Sederhana : Tinggi kekal 5 : 3 : 2 (ikut markah).</p></div>
    <div class="bpg"><section class="bpf" aria-label="Pilihan">
      <div class="bpk">1 · TINGKATAN</div>
      <div class="bpt">${[1, 2, 3, 4, 5].map(x => `<button data-bpt="${x}" aria-pressed="${t === x}" style="--tc:${TWARNA[x]}">Tingkatan ${x}<small>${SPM(x) ? 'SPM' : 'UASA'}</small></button>`).join('')}</div>
      <div class="bpk"><span>2 · BAB</span><button id="bpAll">Pilih semua</button><button id="bpNone">Kosongkan</button></div>
      <div class="bpb2">${babs.map((b, i) => { const n = i + 1, on = BP.babs.includes(n);
        return `<label class="${on ? 'on' : ''}"><input type="checkbox" data-bpb="${n}"${on ? ' checked' : ''}><span>${n}. ${esc(b)}</span><small>${DATA[t].filter(q => babsOf(q).includes(n)).length}</small></label>`; }).join('')}</div>
      <div class="bpk">3 · JENIS KERTAS · ${SPM(t) ? 'SPM' : 'UASA'}</div>
      <div class="bps">${BPJ(t).map(k => `<button data-bps="${k}" aria-pressed="${BP.st === k}"><b>${BPST[k][0]}</b><small>${BPST[k][1]}</small></button>`).join('')}</div>
      ${BP.st === 'A' || BP.st === 'kuiz' || BP.st === 'K1' || BP.st === 'K12' ? `<div class="bpn"><span>${BP.st === 'K12' ? 'Bilangan soalan Kertas 1' : 'Bilangan soalan'}</span>${(SPM(t) ? [10, 20, 40] : [10, 20, 30]).map(n => `<button data-bpn="${n}" aria-pressed="${BP.n === n}">${n}</button>`).join('')}</div>` : ''}
      <button class="ck pri bpgo" id="bpGo">${KILAT} Bina kertas</button>
      ${BP.msg ? `<p class="bpe" role="alert">${esc(BP.msg)}</p>` : ''}
    </section><aside class="bpr" aria-label="Hasil" aria-live="polite">${hasil}</aside></div></div>`;
}
function bindBina() {
  app.querySelectorAll('[data-bpt]').forEach(b => b.onclick = () => { BP.t = +b.dataset.bpt; BP.babs = [1]; BP.msg = ''; BP.res = null; if (!BPJ(BP.t).includes(BP.st)) { BP.st = SPM(BP.t) ? 'K12' : 'ABC'; BP.n = 20; } render(true); });
  app.querySelectorAll('[data-bpb]').forEach(c => c.onchange = () => { const n = +c.dataset.bpb; BP.babs = c.checked ? BP.babs.concat(n) : BP.babs.filter(x => x !== n); BP.msg = ''; render(true); });
  app.querySelectorAll('[data-bps]').forEach(b => b.onclick = () => { BP.st = b.dataset.bps; BP.msg = ''; render(true); });
  app.querySelectorAll('[data-bpn]').forEach(b => b.onclick = () => { BP.n = +b.dataset.bpn; render(true); });
  document.getElementById('bpAll').onclick = () => { BP.babs = (BAB[BP.t] || []).map((x, i) => i + 1); BP.msg = ''; render(true); };
  document.getElementById('bpNone').onclick = () => { BP.babs = []; render(true); };
  document.getElementById('bpGo').onclick = () => { if (!BP.babs.length) { BP.msg = 'Pilih sekurang-kurangnya satu bab.'; return render(true); } bina(false); };
  const u = document.getElementById('bpUlang'); if (u) u.onclick = () => bina(true);
  app.querySelectorAll('[data-kp]').forEach(a => a.onclick = () => { D.cur = a.dataset.kp; save(); });
}

/* ---------- penghala ---------- */
route = () => { const h = location.hash, m = h.match(/^#\/t\/([1-5])/); return h.startsWith('#/kertas') ? 'kertas' : h.startsWith('#/bina') ? 'bina' : m ? +m[1] : 'utama'; };
const _render = render;
render = function (keep) {
  const y = keep ? window.scrollY : 0;
  if (!sudahMasuk()) { app.innerHTML = viewLogin(); document.title = 'Log masuk · Bank Soalan'; bindLogin(); return; }
  const r = route();
  if (r === 'utama') { app.innerHTML = viewUtama(); document.title = 'Bank Soalan Matematik'; bindHead(); window.scrollTo(0, y); return; }
  if (r === 'bina') { app.innerHTML = head() + `<main class="wrap">${viewBina()}</main>` + kaki(); document.title = 'Bina pantas · Bank Soalan'; bindHead(); bindBina(); window.scrollTo(0, y); return; }
  if (typeof r === 'number' && !ADA(r)) {
    ST.t = r; app.innerHTML = head() + `<main class="wrap">${viewSoon(r)}</main>` + kaki(); document.title = `Tingkatan ${r} · Bank Soalan`; bindHead();
    app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { location.hash = '#/t/' + b.dataset.t; });
    window.scrollTo(0, y); return;
  }
  _render(keep);
  app.insertAdjacentHTML('beforeend', kaki());
};
render();

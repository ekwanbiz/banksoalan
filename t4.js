'use strict';
/* =================== BANK SOALAN · TINGKATAN 4 (format SPM 1449) ===================
   Soalan diolah semula (nombor, konteks, rajah baharu; skema dikira semula) berdasarkan gaya soalan
   percubaan SPM negeri 2023 (modul topikal: Downloads/Bank Soalan/SPM_Topikal-2023_T4-Bab*.pdf).
   Kertas 1: bhg 'A' (objektif). Kertas 2: 'X' = Bahagian A, 'Y' = Bahagian B, 'Z' = Bahagian C (jawab satu).
   Bab ikut BAB[4] dalam bank.js. Dimuat selepas t2.js (guna BS_FIG). */

/* ---------- rajah: lakaran graf fungsi kuadratik ---------- */
function bsParab(o) {
  const W = o.w || 220, H = o.h || 170, pd = 22, [x0, x1] = o.x, [y0, y1] = o.y;
  const X = x => pd + (x - x0) / (x1 - x0) * (W - 2 * pd), Y = y => H - pd - (y - y0) / (y1 - y0) * (H - 2 * pd);
  const F = 'font-family="Inter,sans-serif" fill="currentColor"';
  let pts = []; for (let i = 0; i <= 80; i++) { const x = o.cx[0] + (o.cx[1] - o.cx[0]) * i / 80; pts.push(X(x).toFixed(1) + ',' + Y(o.f(x)).toFixed(1)); }
  let h = `<svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${o.alt}"><g stroke="currentColor" stroke-width="1.5" fill="none">`;
  h += `<line x1="${X(x0)}" y1="${Y(0)}" x2="${X(x1) + 8}" y2="${Y(0)}"/><line x1="${X(0)}" y1="${Y(y0)}" x2="${X(0)}" y2="${Y(y1) - 8}"/>`;
  h += `<polyline points="${pts.join(' ')}" stroke-width="2.2"/></g><g ${F} font-size="12">`;
  h += `<text x="${X(x1) + 10}" y="${Y(0) + 4}" font-style="italic">x</text><text x="${X(0) + 5}" y="${Y(y1) - 10}" font-style="italic">${o.yl || 'f(x)'}</text><text x="${X(0) - 12}" y="${Y(0) + 13}">O</text>`;
  (o.pt || []).forEach(p => { h += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.2"/><text x="${X(p[0]) + (p[3] || 6)}" y="${Y(p[1]) + (p[4] || -6)}" font-style="italic">${p[2]}</text>`; });
  return h + '</g></svg>';
}
const BS_T4T = 'font-family="Inter,sans-serif" fill="currentColor" font-size="12"';

Object.assign(BS_FIG, {
  T4B1_03: `<svg viewBox="0 0 220 150" width="200" role="img" aria-label="Segi tiga bersudut tegak PQR, sudut tegak di Q; PQ = x cm, QR = (x + 7) cm, PR = (x + 8) cm">
    <g fill="none" stroke="currentColor" stroke-width="2"><polygon points="40,20 40,125 190,125"/><rect x="40" y="113" width="12" height="12" stroke-width="1.3"/></g>
    <g ${BS_T4T}><text x="30" y="16" font-style="italic">P</text><text x="26" y="140" font-style="italic">Q</text><text x="192" y="140" font-style="italic">R</text>
    <text x="6" y="76"><tspan font-style="italic">x</tspan> cm</text><text x="92" y="142">(<tspan font-style="italic">x</tspan> + 7) cm</text><text x="118" y="66">(<tspan font-style="italic">x</tspan> + 8) cm</text></g></svg>`,
  T4B1_04: `<svg viewBox="0 0 300 140" width="280" role="img" aria-label="Kad P berukuran (x + 4) cm kali (x + 2) cm dan kad Q berukuran (2x + 4) cm kali (x − 1) cm">
    <g fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="2"><rect x="30" y="30" width="90" height="80"/><rect x="160" y="55" width="125" height="55"/></g>
    <g ${BS_T4T}><text x="48" y="22">(<tspan font-style="italic">x</tspan> + 4) cm</text><text x="2" y="74" transform="rotate(-90 14 70)">(<tspan font-style="italic">x</tspan> + 2) cm</text>
    <text x="190" y="47">(2<tspan font-style="italic">x</tspan> + 4) cm</text><text x="214" y="126">(<tspan font-style="italic">x</tspan> − 1) cm</text>
    <text x="66" y="128" font-weight="700">Kad P</text><text x="206" y="88" font-weight="700">Kad Q</text></g></svg>`,
  T4B1_07: `<svg viewBox="0 0 260 160" width="240" role="img" aria-label="Tanah segi empat tepat ABCD dengan kolam KLMN di dalamnya; jarak 3 m di kiri dan kanan, 1 m di atas dan bawah; lebar tanah x m">
    <g fill="none" stroke="currentColor" stroke-width="2"><rect x="20" y="20" width="200" height="120"/></g><rect x="62" y="38" width="116" height="84" fill="currentColor" fill-opacity=".3" stroke="currentColor" stroke-width="1.6"/>
    <g stroke="currentColor" stroke-width="1"><line x1="20" y1="80" x2="62" y2="80"/><line x1="178" y1="80" x2="220" y2="80"/><line x1="120" y1="20" x2="120" y2="38"/><line x1="120" y1="122" x2="120" y2="140"/><line x1="236" y1="20" x2="236" y2="140"/></g>
    <g ${BS_T4T}><text x="12" y="16" font-style="italic">A</text><text x="222" y="16" font-style="italic">B</text><text x="222" y="154" font-style="italic">C</text><text x="10" y="154" font-style="italic">D</text>
    <text x="28" y="76">3 m</text><text x="186" y="76">3 m</text><text x="126" y="33">1 m</text><text x="126" y="136">1 m</text><text x="240" y="84"><tspan font-style="italic">x</tspan> m</text>
    <text x="54" y="34" font-style="italic">K</text><text x="180" y="34" font-style="italic">L</text><text x="180" y="134" font-style="italic">M</text><text x="52" y="134" font-style="italic">N</text></g></svg>`,
  T4B1_08: `<svg viewBox="0 0 270 170" width="250" role="img" aria-label="Segi empat tepat BCDE dengan BC = 24 cm, BH = 6 cm, CD = a cm; segi empat tepat berlorek EFGH dengan EF = (a + 4) cm">
    <rect x="30" y="90" width="150" height="55" fill="currentColor" fill-opacity=".25"/>
    <g fill="none" stroke="currentColor" stroke-width="2"><rect x="30" y="35" width="210" height="110"/><polyline points="30,90 180,90 180,145"/></g>
    <g ${BS_T4T}><text x="20" y="30" font-style="italic">B</text><text x="242" y="30" font-style="italic">C</text><text x="242" y="160" font-style="italic">D</text><text x="20" y="160" font-style="italic">E</text>
    <text x="18" y="94" font-style="italic">H</text><text x="182" y="86" font-style="italic">G</text><text x="176" y="160" font-style="italic">F</text>
    <text x="120" y="26">24 cm</text><text x="2" y="66">6 cm</text><text x="246" y="94" font-style="italic">a</text><text x="78" y="162">(<tspan font-style="italic">a</tspan> + 4) cm</text></g></svg>`,
  T4B1_09: `<svg viewBox="0 0 310 170" width="280" role="img" aria-label="Halaman ABCD; segi empat tepat AGFE tidak berlorek di penjuru A; kawasan selebihnya berlorek; AG = 2x m, GB = 5 m, BC = (2x + 2) m, AE = ED">
    <path d="M30 85 H170 V25 H230 V150 H30 Z" fill="currentColor" fill-opacity=".25"/>
    <g fill="none" stroke="currentColor" stroke-width="2"><rect x="30" y="25" width="200" height="125"/><polyline points="30,85 170,85 170,25"/></g>
    <g stroke="currentColor" stroke-width="1.5"><line x1="24" y1="55" x2="36" y2="55"/><line x1="24" y1="117" x2="36" y2="117"/></g>
    <g ${BS_T4T}><text x="20" y="20" font-style="italic">A</text><text x="166" y="20" font-style="italic">G</text><text x="232" y="20" font-style="italic">B</text><text x="232" y="164" font-style="italic">C</text><text x="20" y="164" font-style="italic">D</text>
    <text x="18" y="89" font-style="italic">E</text><text x="174" y="100" font-style="italic">F</text><text x="86" y="18">2<tspan font-style="italic">x</tspan> m</text><text x="188" y="18">5 m</text><text x="236" y="92">(2<tspan font-style="italic">x</tspan> + 2) m</text></g></svg>`,
  T4B1_10: bsParab({ x: [-1.5, 9], y: [-13, 6], cx: [0, 8], f: x => -x * x + 8 * x - 12, alt: 'Graf fungsi kuadratik f(x) = −x² + 8x − 12 dengan titik maksimum P dan pintasan-y Q', pt: [[4, 4, 'P'], [0, -12, 'Q', 6, 4]] }),
  T4B1_11: bsParab({ x: [-7, 2.5], y: [-7, 6], cx: [-5.6, -0.4], f: x => x * x + 6 * x + 4, alt: 'Lakaran graf f(x) = x² + 6x + q dengan titik minimum (−3, −5)', pt: [[-3, -5, '(−3, −5)', -20, 16]] }),
  T4B1_12: bsParab({ x: [-3.5, 5.5], y: [-10, 6], cx: [-2.6, 4.6], f: x => x * x - 2 * x - 8, alt: 'Graf f(x) = x² − 2x − 8 memotong paksi-x di a dan b', pt: [[-2, 0, 'a', -12, -6], [4, 0, 'b', 4, -6]] }),
  T4B1_13: `<svg viewBox="0 0 250 170" width="230" role="img" aria-label="Taman segi empat tepat EFGH dengan EH = 12 cm, HG = (2x + 5) cm; segi tiga berlorek di E dengan sisi x cm dan x cm; segi tiga berlorek di G dengan sisi 2x cm dan 2x cm">
    <g fill="currentColor" fill-opacity=".3"><polygon points="30,25 65,25 30,60"/><polygon points="220,75 220,145 150,145"/></g>
    <g fill="none" stroke="currentColor" stroke-width="2"><rect x="30" y="25" width="190" height="120"/><line x1="65" y1="25" x2="30" y2="60"/><line x1="220" y1="75" x2="150" y2="145"/></g>
    <g ${BS_T4T}><text x="20" y="20" font-style="italic">E</text><text x="222" y="20" font-style="italic">F</text><text x="222" y="160" font-style="italic">G</text><text x="18" y="160" font-style="italic">H</text>
    <text x="38" y="18"><tspan font-style="italic">x</tspan> cm</text><text x="2" y="46"><tspan font-style="italic">x</tspan></text><text x="224" y="114">2<tspan font-style="italic">x</tspan> cm</text><text x="166" y="160">2<tspan font-style="italic">x</tspan></text>
    <text x="0" y="104">12 cm</text><text x="88" y="164">(2<tspan font-style="italic">x</tspan> + 5) cm</text></g></svg>`
});

var BS_T4 = [
  /* ===================== Bab 1 · Fungsi dan Persamaan Kuadratik ===================== */
  { id: 'T4B1-01', bhg: 'Y', bab: 1, kbat: true,
    q: 'Diberi fungsi kuadratik <i>f</i>(<i>x</i>) = <i>x</i>² + 6<i>x</i> − 7.', qe: 'Given the quadratic function <i>f</i>(<i>x</i>) = <i>x</i>² + 6<i>x</i> − 7.', parts: [
    { l: '(a)', m: 4, aras: 'R', kon: 'Mengaplikasi', q: '(i) Tentukan koordinat titik minimum bagi graf fungsi itu.<br>(ii) Nyatakan persamaan paksi simetri.', qe: '(i) Determine the coordinates of the minimum point of the graph of the function.<br>(ii) State the equation of the axis of symmetry.',
      sk: '(i) <i>x</i> = −FR(6|2(1)) = −3 <b>K1</b><br><i>f</i>(−3) = (−3)² + 6(−3) − 7 = −16 <b>K1</b><br>(−3, −16) <b>N1</b><br>(ii) <i>x</i> = −3 <b>P1</b>' },
    { l: '(b)', m: 5, aras: 'S', kon: 'Mengaplikasi', q: 'Sebuah dinding berbentuk segi empat tepat akan dicat sebelum mural dilukis. Panjang dinding itu ialah <i>x</i> m dan lebarnya ialah (3<i>x</i> + 10) m.<br>(i) Ungkapkan luas dinding itu dalam sebutan <i>x</i>.<br>(ii) Diberi luas dinding itu ialah 272 m², hitung perimeter dinding itu.', qe: 'A rectangular wall will be painted before a mural is drawn. The length of the wall is <i>x</i> m and its width is (3<i>x</i> + 10) m.<br>(i) Express the area of the wall in terms of <i>x</i>.<br>(ii) Given the area of the wall is 272 m², calculate the perimeter of the wall.',
      sk: '(i) <i>x</i>(3<i>x</i> + 10) = 3<i>x</i>² + 10<i>x</i> <b>N1</b><br>(ii) 3<i>x</i>² + 10<i>x</i> − 272 = 0 <b>K1</b><br>(<i>x</i> − 8)(3<i>x</i> + 34) = 0 <b>K1</b><br><i>x</i> = 8 <b>N1</b><br>Perimeter = 2(8 + 34) = 84 m <b>N1</b>' }] },
  { id: 'T4B1-02', bhg: 'X', bab: 1, kbat: true, parts: [
    { l: '', m: 4, aras: 'T', kon: 'Menganalisis', q: 'Encik Daud memandu dengan laju 50<i>p</i> km/j selama (<i>p</i> − 1) jam. Kemudian, dia memandu dengan laju (40<i>p</i> + 10) km/j selama (2<i>p</i> − 3) jam. Jumlah jarak perjalanannya ialah 690 km. Cari nilai <i>p</i>.', qe: 'Encik Daud drives at a speed of 50<i>p</i> km/h for (<i>p</i> − 1) hours. Then, he drives at a speed of (40<i>p</i> + 10) km/h for (2<i>p</i> − 3) hours. The total distance of his journey is 690 km. Find the value of <i>p</i>.',
      sk: '50<i>p</i>(<i>p</i> − 1) + (40<i>p</i> + 10)(2<i>p</i> − 3) = 690 <b>K1</b><br>13<i>p</i>² − 15<i>p</i> − 72 = 0 atau setara <b>K1</b><br>(<i>p</i> − 3)(13<i>p</i> + 24) = 0 <b>K1</b><br><i>p</i> = 3 <b>N1</b>' }] },
  { id: 'T4B1-03', bhg: 'X', bab: 1, fig: 'T4B1_03',
    q: 'Rajah menunjukkan sebuah segi tiga bersudut tegak <i>PQR</i>.', qe: 'The diagram shows a right-angled triangle <i>PQR</i>.', parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Bentukkan satu persamaan kuadratik dalam sebutan <i>x</i>.', qe: 'Form a quadratic equation in terms of <i>x</i>.',
      sk: '<i>x</i>² + (<i>x</i> + 7)² = (<i>x</i> + 8)² <b>K1</b><br><i>x</i>² − 2<i>x</i> − 15 = 0 <b>N1</b>' },
    { l: '(b)', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Hitung nilai <i>x</i> dan seterusnya cari perimeter, dalam cm, segi tiga <i>PQR</i>.', qe: 'Calculate the value of <i>x</i> and hence find the perimeter, in cm, of triangle <i>PQR</i>.',
      sk: '(<i>x</i> − 5)(<i>x</i> + 3) = 0 <b>K1</b><br><i>x</i> = 5 <b>N1</b><br>5 + 12 + 13 <b>K1</b><br>30 cm <b>N1</b>' }] },
  { id: 'T4B1-04', bhg: 'X', bab: 1, kbat: true, fig: 'T4B1_04', parts: [
    { l: '', m: 5, aras: 'T', kon: 'Menganalisis', q: 'Rajah menunjukkan dua keping kad berbentuk segi empat tepat, P dan Q, yang mempunyai luas yang sama. Hitung beza perimeter, dalam cm, antara kad P dengan kad Q.', qe: 'The diagram shows two rectangular cards, P and Q, which have the same area. Calculate the difference in perimeter, in cm, between card P and card Q.',
      sk: '(<i>x</i> + 4)(<i>x</i> + 2) = (2<i>x</i> + 4)(<i>x</i> − 1) <b>K1</b><br><i>x</i>² − 4<i>x</i> − 12 = 0 <b>K1</b><br>(<i>x</i> − 6)(<i>x</i> + 2) = 0 → <i>x</i> = 6 <b>N1</b><br>P: 2(10 + 8) = 36; Q: 2(16 + 5) = 42 <b>K1</b><br>Beza = 6 cm <b>N1</b>' }] },
  { id: 'T4B1-05', bhg: 'X', bab: 1,
    q: 'Diberi fungsi kuadratik <i>f</i>(<i>x</i>) = FR(1|2)<i>x</i>² + 2<i>x</i> − 6.', qe: 'Given the quadratic function <i>f</i>(<i>x</i>) = FR(1|2)<i>x</i>² + 2<i>x</i> − 6.', parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Tentukan pintasan-<i>x</i> bagi graf fungsi kuadratik itu.', qe: 'Determine the <i>x</i>-intercepts of the graph of the quadratic function.',
      sk: '<i>x</i>² + 4<i>x</i> − 12 = 0 → (<i>x</i> + 6)(<i>x</i> − 2) = 0 <b>K1</b><br>−6 dan 2 <b>N1</b>' },
    { l: '(b)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Lakarkan graf fungsi kuadratik itu.', qe: 'Sketch the graph of the quadratic function.', big: true,
      sk: 'Bentuk ∪ melalui pintasan-<i>x</i> −6 dan 2 <b>P1</b><br>Pintasan-<i>y</i> −6 <b>P1</b><br>Titik minimum (−2, −8) <b>P1</b>' }] },
  { id: 'T4B1-06', bhg: 'X', bab: 1, kbat: true, parts: [
    { l: '', m: 3, aras: 'T', kon: 'Menganalisis', q: 'Iman membaling sebiji bola ke dalam jaring yang terletak 3 m dari permukaan tanah. Tinggi bola, <i>h</i> meter, dari tanah selepas <i>t</i> saat diberi oleh <i>h</i> = −2<i>t</i>² + 5<i>t</i> + 1. Bola itu masuk ke dalam jaring semasa sedang turun. Bilakah, dalam saat, bola itu masuk ke dalam jaring?', qe: 'Iman throws a ball into a net which is 3 m above the ground. The height of the ball, <i>h</i> metres, above the ground after <i>t</i> seconds is given by <i>h</i> = −2<i>t</i>² + 5<i>t</i> + 1. The ball enters the net while it is coming down. When, in seconds, does the ball enter the net?',
      sk: '−2<i>t</i>² + 5<i>t</i> + 1 = 3 → 2<i>t</i>² − 5<i>t</i> + 2 = 0 <b>K1</b><br>(2<i>t</i> − 1)(<i>t</i> − 2) = 0 <b>K1</b><br><i>t</i> = 2 s (bola sedang turun) <b>N1</b>' }] },
  { id: 'T4B1-07', bhg: 'X', bab: 1, fig: 'T4B1_07',
    q: 'Rajah menunjukkan sebidang tanah berbentuk segi empat tepat <i>ABCD</i>. Sebuah kolam <i>KLMN</i> dibina di atas tanah itu. Lebar tanah ialah <i>x</i> m dan panjangnya 6 m lebih daripada lebarnya.', qe: 'The diagram shows a rectangular plot of land <i>ABCD</i>. A pond <i>KLMN</i> is built on the land. The width of the land is <i>x</i> m and its length is 6 m more than its width.', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Mengaplikasi', q: 'Bentukkan satu ungkapan kuadratik bagi luas kolam itu dalam sebutan <i>x</i>.', qe: 'Form a quadratic expression for the area of the pond in terms of <i>x</i>.',
      sk: '<i>x</i>(<i>x</i> − 2) = <i>x</i>² − 2<i>x</i> <b>N1</b>' },
    { l: '(b)', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Diberi luas kolam itu ialah 63 m², hitung nilai <i>x</i>.', qe: 'Given the area of the pond is 63 m², calculate the value of <i>x</i>.',
      sk: '<i>x</i>² − 2<i>x</i> − 63 = 0 <b>K1</b><br>(<i>x</i> − 9)(<i>x</i> + 7) = 0 <b>K1</b><br><i>x</i> = 9, <i>x</i> = −7 <b>N1</b><br><i>x</i> = 9 <b>N1</b>' }] },
  { id: 'T4B1-08', bhg: 'X', bab: 1, fig: 'T4B1_08', parts: [
    { l: '', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Rajah menunjukkan dua segi empat tepat, <i>BCDE</i> dan <i>EFGH</i>. <i>BHE</i> dan <i>EFD</i> ialah garis lurus. Diberi luas segi empat tepat berlorek <i>EFGH</i> ialah 96 cm², hitung perimeter, dalam cm, segi empat tepat <i>BCDE</i>.', qe: 'The diagram shows two rectangles, <i>BCDE</i> and <i>EFGH</i>. <i>BHE</i> and <i>EFD</i> are straight lines. Given the area of the shaded rectangle <i>EFGH</i> is 96 cm², calculate the perimeter, in cm, of rectangle <i>BCDE</i>.',
      sk: '(<i>a</i> + 4)(<i>a</i> − 6) = 96 → <i>a</i>² − 2<i>a</i> − 120 = 0 <b>K1</b><br>(<i>a</i> − 12)(<i>a</i> + 10) = 0 <b>K1</b><br><i>a</i> = 12 <b>N1</b><br>2(24 + 12) = 72 cm <b>N1</b>' }] },
  { id: 'T4B1-09', bhg: 'Y', bab: 1, kbat: true, fig: 'T4B1_09',
    q: 'Puan Wani mahu menghias halaman rumahnya yang berbentuk segi empat tepat <i>ABCD</i> seperti dalam rajah. Diberi <i>GB</i> = 5 m dan <i>AE</i> = <i>ED</i>.', qe: 'Puan Wani wants to decorate her yard, which is in the shape of a rectangle <i>ABCD</i> as shown in the diagram. Given <i>GB</i> = 5 m and <i>AE</i> = <i>ED</i>.', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Mengaplikasi', q: 'Bentukkan satu ungkapan kuadratik bagi luas halaman <i>ABCD</i>, <i>A</i> m², dalam sebutan <i>x</i>.', qe: 'Form a quadratic expression for the area of the yard <i>ABCD</i>, <i>A</i> m², in terms of <i>x</i>.',
      sk: '<i>A</i> = (2<i>x</i> + 5)(2<i>x</i> + 2) = 4<i>x</i>² + 14<i>x</i> + 10 <b>N1</b>' },
    { l: '(b)', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Diberi luas halaman itu ialah 130 m², hitung nilai <i>x</i>.', qe: 'Given the area of the yard is 130 m², calculate the value of <i>x</i>.',
      sk: '4<i>x</i>² + 14<i>x</i> − 120 = 0 atau 2<i>x</i>² + 7<i>x</i> − 60 = 0 <b>K1</b><br>(<i>x</i> − 4)(2<i>x</i> + 15) = 0 <b>K1</b><br><i>x</i> = 4, <i>x</i> = −FR(15|2) <b>N1</b><br><i>x</i> = 4 <b>N1</b>' },
    { l: '(c)', m: 4, aras: 'T', kon: 'Menilai', q: 'Puan Wani mahu memasang rumput tiruan pada kawasan berlorek. Harga rumput tiruan ialah RM18.50 semeter persegi dan upah pemasangan ialah RM3.00 semeter persegi. Bajetnya ialah RM2 000. Tentukan sama ada bajet itu mencukupi.', qe: 'Puan Wani wants to install artificial grass on the shaded region. The artificial grass costs RM18.50 per square metre and the installation fee is RM3.00 per square metre. Her budget is RM2 000. Determine whether the budget is sufficient.',
      sk: '<i>AG</i> = 8 m, <i>AE</i> = 5 m dilihat <b>K1</b><br>Luas berlorek = 130 − 8 × 5 = 90 m² <b>K1</b><br>90 × (18.50 + 3.00) = RM1 935 <b>K1</b><br>RM1 935 &lt; RM2 000, bajet mencukupi <b>N1</b>' }] },
  { id: 'T4B1-10', bhg: 'X', bab: 1, fig: 'T4B1_10',
    q: 'Rajah menunjukkan graf fungsi kuadratik <i>f</i>(<i>x</i>) = −<i>x</i>² + 8<i>x</i> − 12. Tentukan', qe: 'The diagram shows the graph of the quadratic function <i>f</i>(<i>x</i>) = −<i>x</i>² + 8<i>x</i> − 12. Determine', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Mengaplikasi', q: 'koordinat titik <i>Q</i>,', qe: 'the coordinates of point <i>Q</i>,', sk: '(0, −12) <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'titik maksimum <i>P</i>.', qe: 'the maximum point <i>P</i>.',
      sk: '<i>x</i> = −FR(8|2(−1)) = 4 <b>K1</b><br><i>f</i>(4) = −16 + 32 − 12 = 4 <b>K1</b><br><i>P</i>(4, 4) <b>N1</b>' }] },
  { id: 'T4B1-11', bhg: 'X', bab: 1, fig: 'T4B1_11',
    q: 'Rajah menunjukkan lakaran graf fungsi kuadratik <i>f</i>(<i>x</i>) = <i>x</i>² + 6<i>x</i> + <i>q</i>. Titik minimum graf itu ialah (−3, −5).', qe: 'The diagram shows a sketch of the graph of the quadratic function <i>f</i>(<i>x</i>) = <i>x</i>² + 6<i>x</i> + <i>q</i>. The minimum point of the graph is (−3, −5).', parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Hitung nilai <i>q</i>.', qe: 'Calculate the value of <i>q</i>.',
      sk: '−5 = (−3)² + 6(−3) + <i>q</i> <b>K1</b><br><i>q</i> = 4 <b>N1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Menganalisis', q: 'Graf itu dipantulkan pada paksi-<i>x</i>. Nyatakan fungsi kuadratik bagi graf yang terhasil dalam bentuk <i>f</i>(<i>x</i>) = <i>ax</i>² + <i>bx</i> + <i>c</i>. Seterusnya, nyatakan persamaan paksi simetri graf itu.', qe: 'The graph is reflected in the <i>x</i>-axis. State the quadratic function of the resulting graph in the form <i>f</i>(<i>x</i>) = <i>ax</i>² + <i>bx</i> + <i>c</i>. Hence, state the equation of the axis of symmetry of the graph.',
      sk: '<i>f</i>(<i>x</i>) = −<i>x</i>² − 6<i>x</i> − 4 <b>P1</b><br><i>x</i> = −3 <b>P1</b>' }] },
  { id: 'T4B1-12', bhg: 'X', bab: 1, fig: 'T4B1_12',
    q: 'Rajah menunjukkan graf fungsi kuadratik <i>f</i>(<i>x</i>) = <i>x</i>² − 2<i>x</i> − 8.', qe: 'The diagram shows the graph of the quadratic function <i>f</i>(<i>x</i>) = <i>x</i>² − 2<i>x</i> − 8.', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Mengaplikasi', q: 'Nyatakan nilai <i>a</i> dan nilai <i>b</i>.', qe: 'State the value of <i>a</i> and of <i>b</i>.', sk: '<i>a</i> = −2, <i>b</i> = 4 <b>P1</b>' },
    { l: '(b)', m: 1, aras: 'R', kon: 'Mengaplikasi', q: 'Nyatakan persamaan paksi simetri.', qe: 'State the equation of the axis of symmetry.', sk: '<i>x</i> = 1 <b>P1</b>' },
    { l: '(c)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Tentukan titik minimum graf itu.', qe: 'Determine the minimum point of the graph.',
      sk: '<i>f</i>(1) = 1 − 2 − 8 = −9 <b>K1</b><br>(1, −9) <b>N1</b>' }] },
  { id: 'T4B1-13', bhg: 'X', bab: 1, kbat: true, fig: 'T4B1_13', parts: [
    { l: '', m: 3, aras: 'S', kon: 'Menganalisis', q: 'Rajah menunjukkan sebuah taman berbentuk segi empat tepat <i>EFGH</i>. Dua kawasan segi tiga yang berlorek ialah kawasan berumput dan kawasan selebihnya disimen. Bentukkan satu ungkapan kuadratik dalam sebutan <i>x</i> bagi luas kawasan bersimen.', qe: 'The diagram shows a rectangular park <i>EFGH</i>. The two shaded triangular regions are grassy and the remaining region is cemented. Form a quadratic expression in terms of <i>x</i> for the area of the cemented region.',
      sk: '12(2<i>x</i> + 5) atau FR(1|2)(<i>x</i>)(<i>x</i>) atau FR(1|2)(2<i>x</i>)(2<i>x</i>) <b>K1</b><br>12(2<i>x</i> + 5) − FR(1|2)<i>x</i>² − 2<i>x</i>² <b>K1</b><br>−FR(5|2)<i>x</i>² + 24<i>x</i> + 60 <b>N1</b>' }] },
  { id: 'T4B1-14', bhg: 'X', bab: 1, parts: [
    { l: '', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Sekeping papan iklan berbentuk segi empat tepat mempunyai panjang 2<i>x</i> m dan lebar (<i>x</i> + 1) m. Luas papan iklan itu ialah 24 m². Hitung perimeter, dalam m, papan iklan itu.', qe: 'A rectangular billboard has a length of 2<i>x</i> m and a width of (<i>x</i> + 1) m. The area of the billboard is 24 m². Calculate the perimeter, in m, of the billboard.',
      sk: '2<i>x</i>(<i>x</i> + 1) = 24 → <i>x</i>² + <i>x</i> − 12 = 0 <b>K1</b><br>(<i>x</i> + 4)(<i>x</i> − 3) = 0 → <i>x</i> = 3 <b>N1</b><br>2(6 + 4) <b>K1</b><br>20 m <b>N1</b>' }] },
  { id: 'T4B1-15', bhg: 'X', bab: 1, parts: [
    { l: '', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Dalam satu sepakan percuma, tinggi bola, <i>h</i> meter, dari permukaan padang selepas <i>t</i> saat diberi oleh <i>h</i> = −5<i>t</i>² + 20<i>t</i>. Buktikan bahawa bola itu jatuh semula ke permukaan padang tepat 4 saat selepas disepak.', qe: 'In a free kick, the height of the ball, <i>h</i> metres, above the field after <i>t</i> seconds is given by <i>h</i> = −5<i>t</i>² + 20<i>t</i>. Prove that the ball falls back onto the field exactly 4 seconds after it is kicked.',
      sk: '0 = −5<i>t</i>² + 20<i>t</i> <b>K1</b><br>−5<i>t</i>(<i>t</i> − 4) = 0 <b>K1</b><br><i>t</i> = 4 (<i>t</i> = 0 ialah ketika disepak) <b>N1</b>' }] }
];

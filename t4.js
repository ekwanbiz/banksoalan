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

/* ---------- rajah: gambar rajah Venn tiga set ---------- */
function bsVenn3(o) {
  const L = o.l, v = o.v || {}, F = BS_T4T;
  const t = (k, x, y) => v[k] !== undefined ? `<text x="${x}" y="${y}" text-anchor="middle">${v[k]}</text>` : '';
  return `<svg viewBox="0 0 250 195" width="240" role="img" aria-label="${o.alt}"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="242" height="187"/><circle cx="98" cy="78" r="50"/><circle cx="152" cy="78" r="50"/><circle cx="125" cy="124" r="50"/></g>
  <g ${F}><text x="12" y="20" font-style="italic">ξ</text><text x="40" y="38" font-style="italic" font-size="14">${L[0]}</text><text x="204" y="38" font-style="italic" font-size="14">${L[1]}</text><text x="182" y="184" font-style="italic" font-size="14">${L[2]}</text>
  ${t('a', 74, 66)}${t('b', 176, 66)}${t('c', 125, 160)}${t('ab', 125, 56)}${t('ac', 96, 116)}${t('bc', 154, 116)}${t('abc', 125, 96)}${t('o', 30, 178)}</g></svg>`;
}
Object.assign(BS_FIG, {
  T4B4_03: bsVenn3({ l: ['F', 'T', 'B'], alt: 'Gambar rajah Venn tidak lengkap dengan set F, T dan B yang bersilang' }),
  T4B4_06: bsVenn3({ l: ['J', 'K', 'S'], v: { abc: '12' }, alt: 'Gambar rajah Venn tidak lengkap dengan set J, K dan S; kawasan persilangan ketiga-tiga set ialah 12' }),
  T4B4_09: bsVenn3({ l: ['A', 'B', 'C'], v: { a: '3x', b: '7', c: '5', ab: '6', ac: '4', bc: 'x', abc: '2', o: '2x' }, alt: 'Gambar rajah Venn set A, B dan C dengan bilangan unsur: A sahaja 3x, B sahaja 7, C sahaja 5, A dan B sahaja 6, A dan C sahaja 4, B dan C sahaja x, ketiga-tiga 2, di luar 2x' }),
  T4B4_10: bsVenn3({ l: ['P', 'Q', 'R'], alt: 'Gambar rajah Venn set P, Q dan R yang bersilang dengan ξ = P ∪ Q ∪ R' })
});

/* ================= BAB 2 · ASAS NOMBOR ================= */
BS_T4.push(
  { id: 'T4B2-01', bhg: 'X', bab: 2, parts: [
    { l: '', m: 3, aras: 'R', kon: 'Mengaplikasi', q: 'Puan Rozita membeli sebuah beg dan sepasang kasut. Harga beg itu ialah RM1221<sub>4</sub> dan harga kasut itu ialah RM213<sub>5</sub>. Berapakah jumlah wang yang perlu dibayar oleh Puan Rozita? Berikan jawapan dalam asas empat.', qe: 'Puan Rozita bought a bag and a pair of shoes. The price of the bag is RM1221<sub>4</sub> and the price of the shoes is RM213<sub>5</sub>. How much does Puan Rozita have to pay? Give the answer in base four.',
      sk: '105 atau 58 atau 213<sub>5</sub> = 322<sub>4</sub> <b>K1</b><br>105 + 58 = 163 atau 1221<sub>4</sub> + 322<sub>4</sub> <b>K1</b><br>RM2203<sub>4</sub> <b>N1</b>' }] },
  { id: 'T4B2-02', bhg: 'X', bab: 2, parts: [
    { l: '', m: 4, aras: 'T', kon: 'Menilai', q: 'Sempena jualan murah hujung tahun, Aina membeli jam tangan jenama P yang harga asalnya RM120 dengan bayaran RM312<sub>5</sub>. Balqis pula membeli jam tangan jenama Q yang harga asalnya RM90 dengan bayaran RM112<sub>7</sub>. Siapakah yang mendapat peratus diskaun yang lebih tinggi? Tunjukkan pengiraan anda.', qe: 'In conjunction with a year-end sale, Aina bought a brand P watch with an original price of RM120 and paid RM312<sub>5</sub>. Balqis bought a brand Q watch with an original price of RM90 and paid RM112<sub>7</sub>. Who received the higher percentage discount? Show your calculation.',
      sk: '(3 × 5²) + (1 × 5¹) + (2 × 5⁰) atau (1 × 7²) + (1 × 7¹) + (2 × 7⁰) <b>K1</b><br>82 dan 58 <b>K1</b><br>31.7% dan 35.6% atau setara <b>K1</b><br>Balqis <b>N1</b>' }] },
  { id: 'T4B2-03', bhg: 'X', bab: 2, parts: [
    { l: '', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Pak Hasan berumur 58 tahun, manakala umur cucunya ialah nombor dua digit yang terbesar dalam asas empat. Hitung beza umur mereka dalam asas dua.', qe: 'Pak Hasan is 58 years old, while the age of his grandson is the largest two-digit number in base four. Calculate the difference in their ages in base two.',
      sk: '33<sub>4</sub> <b>K1</b><br>15 atau 43 <b>K1</b><br>101011<sub>2</sub> <b>N1</b>' }] },
  { id: 'T4B2-04', bhg: 'X', bab: 2, parts: [
    { l: '', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Sebiji kuih bakar berbentuk kuboid mempunyai panjang 50<sub>8</sub> cm, lebar 110<sub>4</sub> cm dan tinggi 6 cm. Kuih itu dipotong kepada 20 keping yang sama saiz. Hitung isi padu, dalam cm³, sekeping kuih itu. Seterusnya, nyatakan nilai itu dalam asas enam.', qe: 'A cuboid-shaped baked cake has a length of 50<sub>8</sub> cm, a width of 110<sub>4</sub> cm and a height of 6 cm. The cake is cut into 20 pieces of the same size. Calculate the volume, in cm³, of one piece of the cake. Hence, state the value in base six.',
      sk: '40 dan 20 <b>K1</b><br>(40 × 20 × 6) ÷ 20 <b>K1</b><br>240 cm³ <b>N1</b><br>1040<sub>6</sub> <b>N1</b>' }] },
  { id: 'T4B2-05', bhg: 'X', bab: 2, parts: [
    { l: '', m: 3, aras: 'S', kon: 'Menilai', q: 'Encik Faizal ingin membawa keluarganya bercuti ke Sabah. Agensi Pelancongan Bayu menawarkan pakej berharga RM13562<sub>8</sub>, manakala Agensi Pelancongan Kinabalu menawarkan pakej yang sama berharga RM43142<sub>6</sub>. Tentukan agensi yang patut dipilih oleh Encik Faizal. Justifikasikan jawapan anda.', qe: 'Encik Faizal wants to take his family on a holiday to Sabah. Bayu Travel Agency offers a package priced at RM13562<sub>8</sub>, while Kinabalu Travel Agency offers the same package at RM43142<sub>6</sub>. Determine which agency Encik Faizal should choose. Justify your answer.',
      sk: 'RM6002 <b>K1</b><br>RM5894 <b>K1</b><br>Agensi Pelancongan Kinabalu, lebih murah <b>N1</b>' }] },
  { id: 'T4B2-06', bhg: 'X', bab: 2, parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Nyatakan nilai digit yang bergaris dalam nombor 2<u>5</u>16<sub>8</sub>.', qe: 'State the value of the underlined digit in the number 2<u>5</u>16<sub>8</sub>.',
      sk: '320 <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Diberi 1203<sub>7</sub> = (1 × 7<sup><i>m</i></sup>) + (2 × 7²) + (<i>n</i> × 7⁰), tentukan nilai <i>m</i>, nilai <i>n</i> dan nilai <i>m</i> + <i>n</i>.', qe: 'Given 1203<sub>7</sub> = (1 × 7<sup><i>m</i></sup>) + (2 × 7²) + (<i>n</i> × 7⁰), determine the values of <i>m</i>, <i>n</i> and <i>m</i> + <i>n</i>.',
      sk: '<i>m</i> = 3 <b>N1</b><br><i>n</i> = 3 <b>N1</b><br><i>m</i> + <i>n</i> = 6 <b>N1</b>' }] },
  { id: 'T4B2-07', bhg: 'X', bab: 2, parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Pasukan bola jaring SMK Seri Jaya berada dalam kumpulan B bersama-sama lima pasukan lain dalam satu kejohanan liga. Setiap pasukan bertemu setiap pasukan lain sekali sahaja. Jumlah perlawanan bagi <i>n</i> pasukan ialah FR(<i>n</i>(<i>n</i> − 1)|2). Nyatakan bilangan pasukan dalam kumpulan B.', qe: 'The SMK Seri Jaya netball team is in group B together with five other teams in a league tournament. Each team plays every other team once only. The total number of matches for <i>n</i> teams is FR(<i>n</i>(<i>n</i> − 1)|2). State the number of teams in group B.',
      sk: '6 <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Tentukan jumlah perlawanan bagi kumpulan B. Seterusnya, berikan jawapan anda dalam asas tiga.', qe: 'Determine the total number of matches for group B. Hence, give your answer in base three.',
      sk: 'FR(6(6 − 1)|2) atau 15 <b>K1</b><br>120<sub>3</sub> <b>N1</b>' }] },
  { id: 'T4B2-08', bhg: 'X', bab: 2, parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Mengaplikasi', q: 'Encik Daniel ingin membeli sebuah mesin penuai untuk kebun sawitnya. Harga mesin A ialah RM110504<sub>9</sub> dan harga mesin B ialah RM362214<sub>7</sub>. Ungkapkan RM110504<sub>9</sub> sebagai nombor dalam asas sepuluh.', qe: 'Encik Daniel wants to buy a harvesting machine for his oil palm plantation. The price of machine A is RM110504<sub>9</sub> and the price of machine B is RM362214<sub>7</sub>. Express RM110504<sub>9</sub> as a number in base ten.',
      sk: 'RM66 019 <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'S', kon: 'Menilai', q: 'Tentukan mesin yang lebih murah untuk dibeli oleh Encik Daniel.', qe: 'Determine which machine is cheaper for Encik Daniel to buy.',
      sk: '(3 × 7⁵) + (6 × 7⁴) + (2 × 7³) + (2 × 7²) + (1 × 7¹) + (4 × 7⁰) <b>K1</b><br>RM65 622 <b>N1</b><br>Mesin B <b>N1</b>' }] },
  { id: 'T4B2-09', bhg: 'X', bab: 2, parts: [
    { l: '', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Puan Halimah menjual nasi kukus berharga RM12 sebungkus dan nasi ayam penyet berharga RM15 sebungkus. Pada suatu hari, hasil jualan 30 bungkus nasi kukus dan <i>x</i> bungkus nasi ayam penyet ialah RM1262<sub>8</sub>. Cari bilangan bungkus nasi ayam penyet yang dijual.', qe: 'Puan Halimah sells steamed rice at RM12 per pack and smashed chicken rice at RM15 per pack. On one day, the sales of 30 packs of steamed rice and <i>x</i> packs of smashed chicken rice are RM1262<sub>8</sub>. Find the number of packs of smashed chicken rice sold.',
      sk: '690 <b>K1</b><br>(30 × 12) + 15<i>x</i> = 690 atau setara <b>K1</b><br>22 <b>N1</b>' }] }
);

/* ================= BAB 3 · PENAAKULAN LOGIK ================= */
BS_T4.push(
  { id: 'T4B3-01', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Tentukan sama ada pernyataan berikut adalah benar atau palsu.<br>{1, 4, 9} ∩ {nombor kuasa dua sempurna} = {1, 4, 9}', qe: 'Determine whether the following statement is true or false.<br>{1, 4, 9} ∩ {perfect squares} = {1, 4, 9}',
      sk: 'Benar <b>P1</b>' },
    { l: '(b)', m: 1, aras: 'R', kon: 'Mengingat', q: 'Tentukan akibat bagi implikasi berikut.<br>Jika sebuah poligon ialah heksagon, maka poligon itu mempunyai enam sisi.', qe: 'Determine the consequent of the following implication.<br>If a polygon is a hexagon, then the polygon has six sides.',
      sk: 'Poligon itu mempunyai enam sisi <b>P1</b>' },
    { l: '(c)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Bilangan pelawat ke sebuah taman rekreasi mengikut formula <i>p</i>(<i>t</i>) = 120(<i>t</i>² + 2<i>t</i> + 80), dengan keadaan <i>t</i> ialah bilangan tahun. Buat satu kesimpulan secara deduktif tentang bilangan pelawat ke taman rekreasi itu dari 1 Januari 2018 hingga 31 Disember 2022.', qe: 'The number of visitors to a recreational park follows the formula <i>p</i>(<i>t</i>) = 120(<i>t</i>² + 2<i>t</i> + 80), where <i>t</i> is the number of years. Make a deductive conclusion about the number of visitors to the park from 1 January 2018 until 31 December 2022.',
      sk: '120[(5)² + 2(5) + 80] <b>K1</b><br>13 800 orang <b>N1</b>' }] },
  { id: 'T4B3-02', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Memahami', q: 'Nyatakan akas bagi pernyataan berikut. Seterusnya, tentukan sama ada akas itu benar atau palsu.<br>Jika <i>n</i> &gt; 8, maka <i>n</i> &gt; 5.', qe: 'State the converse of the following statement. Hence, determine whether the converse is true or false.<br>If <i>n</i> &gt; 8, then <i>n</i> &gt; 5.',
      sk: 'Jika <i>n</i> &gt; 5, maka <i>n</i> &gt; 8 <b>P1</b><br>Palsu <b>P1</b>' },
    { l: '(b)', m: 1, aras: 'S', kon: 'Mengaplikasi', q: 'Lengkapkan hujah berikut.<br>Premis 1: ................................<br>Premis 2: 3<sup><i>x</i> − 1</sup> = 27<br>Kesimpulan: <i>x</i> = 4', qe: 'Complete the following argument.<br>Premise 1: ................................<br>Premise 2: 3<sup><i>x</i> − 1</sup> = 27<br>Conclusion: <i>x</i> = 4',
      sk: 'Jika 3<sup><i>x</i> − 1</sup> = 27, maka <i>x</i> = 4 <b>P1</b>' }] },
  { id: 'T4B3-03', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 3, aras: 'R', kon: 'Memahami', q: '(i) Tentukan sama ada ayat berikut ialah pernyataan atau bukan pernyataan: 2<i>y</i>(<i>y</i> − <i>x</i>) = 2<i>y</i>² − 2<i>xy</i><br>(ii) Gabungkan pernyataan <i>p</i> dan <i>q</i> berikut menggunakan perkataan "dan". Seterusnya, tentukan sama ada pernyataan majmuk itu benar atau palsu.<br><i>p</i>: 4<i>a</i> + <i>a</i> = 5<i>a</i>²<br><i>q</i>: 2⁰ + 5⁰ = 2', qe: '(i) Determine whether the following sentence is a statement or a non-statement: 2<i>y</i>(<i>y</i> − <i>x</i>) = 2<i>y</i>² − 2<i>xy</i><br>(ii) Combine the following statements <i>p</i> and <i>q</i> using the word "and". Hence, determine whether the compound statement is true or false.<br><i>p</i>: 4<i>a</i> + <i>a</i> = 5<i>a</i>²<br><i>q</i>: 2⁰ + 5⁰ = 2',
      sk: '(i) Pernyataan <b>P1</b><br>(ii) 4<i>a</i> + <i>a</i> = 5<i>a</i>² dan 2⁰ + 5⁰ = 2 <b>P1</b><br>Palsu <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Memahami', q: 'Antejadian: RT(<i>k</i>² + 6²) = 10<br>Akibat: <i>k</i> = 8<br>(i) Tulis satu implikasi berdasarkan antejadian dan akibat di atas.<br>(ii) Seterusnya, tulis songsangan bagi implikasi itu.', qe: 'Antecedent: RT(<i>k</i>² + 6²) = 10<br>Consequent: <i>k</i> = 8<br>(i) Write an implication based on the antecedent and consequent above.<br>(ii) Hence, write the inverse of the implication.',
      sk: '(i) Jika RT(<i>k</i>² + 6²) = 10, maka <i>k</i> = 8 <b>P1</b><br>(ii) Jika RT(<i>k</i>² + 6²) ≠ 10, maka <i>k</i> ≠ 8 <b>P1</b>' }] },
  { id: 'T4B3-04', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Memahami', q: 'Tulis dua implikasi berdasarkan pernyataan majmuk berikut.<br>Suatu segi tiga ialah segi tiga sama sisi jika dan hanya jika setiap sudut pedalamannya ialah 60°.', qe: 'Write two implications based on the following compound statement.<br>A triangle is an equilateral triangle if and only if each of its interior angles is 60°.',
      sk: 'Implikasi 1: Jika suatu segi tiga ialah segi tiga sama sisi, maka setiap sudut pedalamannya ialah 60°. <b>P1</b><br>Implikasi 2: Jika setiap sudut pedalaman suatu segi tiga ialah 60°, maka segi tiga itu ialah segi tiga sama sisi. <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'T', kon: 'Menganalisis', q: 'Tulis kontrapositif bagi pernyataan berikut dan seterusnya tentukan nilai kebenarannya.<br>Jika <i>x</i>² = 49, maka <i>x</i> = 7.', qe: 'Write the contrapositive of the following statement and hence determine its truth value.<br>If <i>x</i>² = 49, then <i>x</i> = 7.',
      sk: 'Jika <i>x</i> ≠ 7, maka <i>x</i>² ≠ 49 <b>P1</b><br>Palsu (contoh: <i>x</i> = −7) <b>P1</b>' }] },
  { id: 'T4B3-05', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Menilai', q: 'Tentukan sama ada hujah berikut kuat atau lemah serta meyakinkan atau tidak meyakinkan. Justifikasikan jawapan anda.<br>Premis 1: 2 ialah faktor bagi 20.<br>Premis 2: 4 ialah faktor bagi 20.<br>Premis 3: 10 ialah faktor bagi 20.<br>Kesimpulan: Semua faktor bagi 20 ialah nombor genap.', qe: 'Determine whether the following argument is strong or weak and cogent or not cogent. Justify your answer.<br>Premise 1: 2 is a factor of 20.<br>Premise 2: 4 is a factor of 20.<br>Premise 3: 10 is a factor of 20.<br>Conclusion: All factors of 20 are even numbers.',
      sk: 'Lemah dan tidak meyakinkan <b>P1</b><br>kerana kesimpulan palsu (1 dan 5 ialah faktor bagi 20 tetapi bukan nombor genap) <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Buat satu kesimpulan umum secara induktif bagi urutan nombor −1, 5, 15, 29, ... yang mengikut pola berikut.<br>−1 = (2 × 1) − 3<br>5 = (2 × 4) − 3<br>15 = (2 × 9) − 3<br>29 = (2 × 16) − 3', qe: 'Make a general conclusion by induction for the sequence of numbers −1, 5, 15, 29, ... which follows the pattern below.<br>−1 = (2 × 1) − 3<br>5 = (2 × 4) − 3<br>15 = (2 × 9) − 3<br>29 = (2 × 16) − 3',
      sk: '(2 × <i>n</i>²) − 3, <i>n</i> = 1, 2, 3, 4, ... <b>P2</b><br>Nota: (2 × <i>n</i>²) − 3 sahaja, beri <b>P1</b>' }] },
  { id: 'T4B3-06', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengingat', q: 'Tentukan antejadian dan akibat daripada implikasi berikut.<br>Jika (<i>k</i> + 5)(<i>k</i> − 5) ≠ 0, maka <i>k</i>² ≠ 25.', qe: 'Determine the antecedent and consequent of the following implication.<br>If (<i>k</i> + 5)(<i>k</i> − 5) ≠ 0, then <i>k</i>² ≠ 25.',
      sk: 'Antejadian: (<i>k</i> + 5)(<i>k</i> − 5) ≠ 0 <b>P1</b><br>Akibat: <i>k</i>² ≠ 25 <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Menilai', q: '(i) Tulis Premis 2 untuk melengkapkan hujah berikut.<br>Premis 1: Jika <i>m</i> ialah faktor bagi 15, maka 15 boleh dibahagi tepat dengan <i>m</i>.<br>Premis 2: ................................<br>Kesimpulan: 4 bukan faktor bagi 15.<br>(ii) Tentukan sama ada hujah di atas sah dan munasabah.', qe: '(i) Write Premise 2 to complete the following argument.<br>Premise 1: If <i>m</i> is a factor of 15, then 15 is divisible by <i>m</i>.<br>Premise 2: ................................<br>Conclusion: 4 is not a factor of 15.<br>(ii) Determine whether the argument above is valid and sound.',
      sk: '(i) 15 tidak boleh dibahagi tepat dengan 4 <b>P1</b><br>(ii) Sah dan munasabah <b>P1</b>' }] },
  { id: 'T4B3-07', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Tentukan sama ada pernyataan majmuk berikut adalah benar atau palsu.<br>Heksagon sekata mempunyai 6 sisi atau 5 bucu.', qe: 'Determine whether the following compound statement is true or false.<br>A regular hexagon has 6 sides or 5 vertices.',
      sk: 'Benar <b>P1</b>' },
    { l: '(b)', m: 1, aras: 'S', kon: 'Memahami', q: 'Bina satu implikasi yang sesuai berdasarkan pasangan implikasi berikut.<br>Jika <i>x</i> + 3 = 7, maka <i>x</i> = 4.<br>Jika <i>x</i> = 4, maka <i>x</i> + 3 = 7.', qe: 'Make an appropriate implication based on the following pair of implications.<br>If <i>x</i> + 3 = 7, then <i>x</i> = 4.<br>If <i>x</i> = 4, then <i>x</i> + 3 = 7.',
      sk: '<i>x</i> + 3 = 7 jika dan hanya jika <i>x</i> = 4 <b>P1</b>' },
    { l: '(c)', m: 2, aras: 'T', kon: 'Menilai', q: 'Tentukan sama ada hujah berikut sah dan munasabah. Sekiranya tidak, berikan justifikasi anda.<br>Premis 1: Jika 3 ialah faktor bagi 12, maka 12 boleh dibahagi tepat dengan 3.<br>Premis 2: 12 boleh dibahagi tepat dengan 3.<br>Kesimpulan: 3 ialah faktor bagi 12.', qe: 'Determine whether the following argument is valid and sound. If it is not, justify your answer.<br>Premise 1: If 3 is a factor of 12, then 12 is divisible by 3.<br>Premise 2: 12 is divisible by 3.<br>Conclusion: 3 is a factor of 12.',
      sk: 'Tidak sah dan tidak munasabah <b>P1</b><br>kerana tidak mematuhi bentuk hujah deduktif yang sah <b>P1</b>' }] },
  { id: 'T4B3-08', bhg: 'X', bab: 3, parts: [
    { l: '', m: 4, aras: 'S', kon: 'Memahami', q: 'Tentukan nilai kebenaran implikasi di bawah.<br>"Jika 4<i>x</i> = 12, maka <i>x</i> = 3"<br>Seterusnya, tulis akas, songsangan dan kontrapositif bagi implikasi tersebut.', qe: 'Determine the truth value of the implication below.<br>"If 4<i>x</i> = 12, then <i>x</i> = 3"<br>Hence, write the converse, inverse and contrapositive of the implication.',
      sk: 'Benar <b>P1</b><br>Akas: Jika <i>x</i> = 3, maka 4<i>x</i> = 12 <b>P1</b><br>Songsangan: Jika 4<i>x</i> ≠ 12, maka <i>x</i> ≠ 3 <b>P1</b><br>Kontrapositif: Jika <i>x</i> ≠ 3, maka 4<i>x</i> ≠ 12 <b>P1</b>' }] },
  { id: 'T4B3-09', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Memahami', q: 'Gabungkan dua pernyataan <i>p</i> dan <i>q</i> berikut menggunakan perkataan "atau" untuk membentuk pernyataan majmuk. Seterusnya, tentukan nilai kebenaran pernyataan majmuk itu.<br><i>p</i>: Sfera mempunyai satu permukaan melengkung.<br><i>q</i>: Isi padu silinder ialah FR(1|3)π<i>j</i>²<i>t</i>.', qe: 'Combine the following statements <i>p</i> and <i>q</i> using the word "or" to form a compound statement. Hence, determine the truth value of the compound statement.<br><i>p</i>: A sphere has one curved surface.<br><i>q</i>: The volume of a cylinder is FR(1|3)π<i>r</i>²<i>h</i>.',
      sk: 'Sfera mempunyai satu permukaan melengkung atau isi padu silinder ialah FR(1|3)π<i>j</i>²<i>t</i> <b>P1</b><br>Benar <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Lengkapkan kesimpulan hujah di bawah dan nyatakan jenis hujah sama ada deduktif atau induktif.<br>Premis 1: Semua gandaan 6 ialah gandaan 3.<br>Premis 2: 54 ialah gandaan 6.<br>Kesimpulan: ................................', qe: 'Complete the conclusion of the argument below and state whether the argument is deductive or inductive.<br>Premise 1: All multiples of 6 are multiples of 3.<br>Premise 2: 54 is a multiple of 6.<br>Conclusion: ................................',
      sk: '54 ialah gandaan 3 <b>P1</b><br>Hujah deduktif <b>P1</b>' }] },
  { id: 'T4B3-10', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Mengingat', q: 'Tentukan sama ada ayat berikut merupakan pernyataan atau bukan pernyataan.<br>9 ialah nombor perdana.', qe: 'Determine whether the following sentence is a statement or not a statement.<br>9 is a prime number.',
      sk: 'Pernyataan <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Memahami', q: 'Tulis songsangan bagi implikasi berikut dan tentukan nilai kebenarannya.<br>Jika <i>y</i> = 4, maka 2<i>y</i> − 1 = 7.', qe: 'Write the inverse of the following implication and determine its truth value.<br>If <i>y</i> = 4, then 2<i>y</i> − 1 = 7.',
      sk: 'Jika <i>y</i> ≠ 4, maka 2<i>y</i> − 1 ≠ 7 <b>P1</b><br>Benar <b>P1</b>' },
    { l: '(c)', m: 2, aras: 'T', kon: 'Menilai', q: 'Tentukan sama ada hujah berikut sah atau tidak sah serta munasabah atau tidak munasabah.<br>Premis 1: Jika <i>q</i> &gt; 3, maka <i>q</i> &gt; 1.<br>Premis 2: <i>q</i> &gt; 1.<br>Kesimpulan: <i>q</i> &gt; 3.', qe: 'Determine whether the following argument is valid or not valid and sound or not sound.<br>Premise 1: If <i>q</i> &gt; 3, then <i>q</i> &gt; 1.<br>Premise 2: <i>q</i> &gt; 1.<br>Conclusion: <i>q</i> &gt; 3.',
      sk: 'Tidak sah <b>P1</b><br>Tidak munasabah <b>P1</b>' }] },
  { id: 'T4B3-11', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 2, aras: 'T', kon: 'Menganalisis', q: 'Nyatakan akas bagi pernyataan berikut. Seterusnya, tentukan sama ada akas tersebut benar atau palsu.<br>Jika 3<i>k</i> &gt; 12, maka 20 − 3<i>k</i> &lt; 10.', qe: 'State the converse of the following statement. Hence, determine whether the converse is true or false.<br>If 3<i>k</i> &gt; 12, then 20 − 3<i>k</i> &lt; 10.',
      sk: 'Jika 20 − 3<i>k</i> &lt; 10, maka 3<i>k</i> &gt; 12 <b>P1</b><br>Palsu (contoh: <i>k</i> = 3.5) <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Menilai', q: 'Tentukan sama ada hujah berikut kuat atau lemah, serta meyakinkan atau tidak meyakinkan. Justifikasikan jawapan anda.<br>Premis 1: 15 boleh dibahagi tepat dengan 3.<br>Premis 2: 21 boleh dibahagi tepat dengan 3.<br>Kesimpulan: Semua nombor ganjil boleh dibahagi tepat dengan 3.', qe: 'Determine whether the given argument is strong or weak, and cogent or not cogent. Justify your answer.<br>Premise 1: 15 is divisible by 3.<br>Premise 2: 21 is divisible by 3.<br>Conclusion: All odd numbers are divisible by 3.',
      sk: 'Hujah lemah dan tidak meyakinkan <b>P1</b><br>kerana premis benar tetapi kesimpulan palsu <b>P1</b>' }] },
  { id: 'T4B3-12', bhg: 'X', bab: 3, parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Mengaplikasi', q: 'Tulis Premis 2 untuk melengkapkan hujah berikut.<br>Premis 1: Jika <i>x</i> boleh dibahagi tepat dengan 6, maka <i>x</i> boleh dibahagi tepat dengan 3.<br>Premis 2: ................................<br>Kesimpulan: 18 tidak boleh dibahagi tepat dengan 6.', qe: 'Write Premise 2 to complete the following argument.<br>Premise 1: If <i>x</i> is divisible by 6, then <i>x</i> is divisible by 3.<br>Premise 2: ................................<br>Conclusion: 18 is not divisible by 6.',
      sk: '18 tidak boleh dibahagi tepat dengan 3 <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'T', kon: 'Menilai', q: 'Adakah hujah di (a) sah dan munasabah? Sekiranya tidak, berikan justifikasi anda.', qe: 'Is the argument in (a) valid and sound? If it is not, justify your answer.',
      sk: 'Sah <b>P1</b><br>Tidak munasabah <b>P1</b><br>kerana Premis 2 dan kesimpulan adalah palsu <b>N1</b>' }] }
);

/* ================= BAB 4 · OPERASI SET ================= */
BS_T4.push(
  { id: 'T4B4-01', bhg: 'X', bab: 4, parts: [
    { l: '(a)', m: 3, aras: 'R', kon: 'Memahami', q: 'Dalam satu pertandingan kuiz, Hakim perlu memilih satu daripada tiga sampul soalan.<br>Sampul A: Nombor perdana kurang daripada 12<br>Sampul B: Faktor bagi 12<br>Sampul C: Gandaan 6 kurang daripada 20<br>Senaraikan semua jawapan bagi soalan dalam setiap sampul A, B dan C.', qe: 'In a quiz competition, Hakim has to choose one of three question envelopes.<br>Envelope A: Prime numbers less than 12<br>Envelope B: Factors of 12<br>Envelope C: Multiples of 6 less than 20<br>List all the answers for the questions in each envelope A, B and C.',
      sk: 'A = {2, 3, 5, 7, 11} <b>P1</b><br>B = {1, 2, 3, 4, 6, 12} <b>P1</b><br>C = {6, 12, 18} <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Lukis satu gambar rajah Venn untuk menunjukkan hubungan antara set A, set B dan set C.', qe: 'Draw a Venn diagram to show the relationship among set A, set B and set C.', ruang: 60,
      sk: 'A dan B bersilang dengan A ∩ B = {2, 3}; B dan C bersilang dengan B ∩ C = {6, 12}; A dan C tidak bersilang <b>P1</b><br>Semua unsur diletakkan di kawasan yang betul (5, 7, 11 dalam A sahaja; 1, 4 dalam B sahaja; 18 dalam C sahaja) <b>P1</b>' }] },
  { id: 'T4B4-02', bhg: 'X', bab: 4, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Memahami', q: 'Diberi set semesta ξ = {<i>x</i> : 6 ≤ <i>x</i> ≤ 15, <i>x</i> ialah integer}, set K = {<i>x</i> : <i>x</i> ialah nombor genap} dan set L = {<i>x</i> : <i>x</i> ialah faktor bagi 30}. Senaraikan semua unsur bagi set K dan set L.', qe: 'Given the universal set ξ = {<i>x</i> : 6 ≤ <i>x</i> ≤ 15, <i>x</i> is an integer}, set K = {<i>x</i> : <i>x</i> is an even number} and set L = {<i>x</i> : <i>x</i> is a factor of 30}. List all the elements of set K and set L.',
      sk: 'K = {6, 8, 10, 12, 14} <b>P1</b><br>L = {6, 10, 15} <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Seterusnya, lukis gambar rajah Venn untuk mewakili hubungan antara set ξ, set K dan set L.', qe: 'Hence, draw a Venn diagram to represent the relationship between set ξ, set K and set L.', ruang: 60,
      sk: 'K dan L bersilang dalam ξ <b>P1</b><br>K ∩ L = {6, 10}; 8, 12, 14 dalam K sahaja; 15 dalam L sahaja <b>P1</b><br>7, 9, 11, 13 di luar K dan L <b>P1</b>' }] },
  { id: 'T4B4-03', bhg: 'X', bab: 4, fig: 'T4B4_03', parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Satu soal selidik tentang permainan yang digemari oleh sekumpulan murid telah dijalankan. Setiap murid menggemari sekurang-kurangnya satu permainan. Hasilnya: bola sepak 48 orang, sepak takraw 36 orang, badminton 30 orang, bola sepak dan sepak takraw 14 orang, sepak takraw dan badminton 9 orang, bola sepak dan badminton 8 orang, ketiga-tiga permainan 3 orang.<br>Diberi F = {murid yang menggemari bola sepak}, T = {murid yang menggemari sepak takraw} dan B = {murid yang menggemari badminton}. Lengkapkan gambar rajah Venn di atas.', qe: 'A survey on the games liked by a group of students was carried out. Every student likes at least one game. The results: football 48 students, sepak takraw 36 students, badminton 30 students, football and sepak takraw 14 students, sepak takraw and badminton 9 students, football and badminton 8 students, all three games 3 students.<br>Given F = {students who like football}, T = {students who like sepak takraw} and B = {students who like badminton}. Complete the Venn diagram above.',
      sk: 'Ketiga-tiga: 3; F ∩ T sahaja: 11; T ∩ B sahaja: 6; F ∩ B sahaja: 5 <b>P1</b><br>F sahaja: 29; T sahaja: 16; B sahaja: 16 <b>P1</b>' },
    { l: '(b)', m: 1, aras: 'S', kon: 'Mengaplikasi', q: 'Hitung bilangan murid yang menggemari sekurang-kurangnya dua jenis permainan.', qe: 'Calculate the number of students who like at least two types of games.',
      sk: '11 + 6 + 5 + 3 = 25 <b>N1</b>' },
    { l: '(c)', m: 1, aras: 'T', kon: 'Menganalisis', q: 'Seterusnya, hitung bilangan murid yang tidak menggemari bola sepak.', qe: 'Hence, calculate the number of students who do not like football.',
      sk: '16 + 16 + 6 = 38 <b>N1</b>' }] },
  { id: 'T4B4-04', bhg: 'X', bab: 4, parts: [
    { l: '(a)', m: 3, aras: 'R', kon: 'Memahami', q: 'Diberi bahawa set semesta ξ = {<i>x</i> : <i>x</i> ialah integer, 1 ≤ <i>x</i> ≤ 25}.<br>Set P = {<i>x</i> : <i>x</i> ialah nombor kuasa dua sempurna}<br>Set Q = {<i>x</i> : <i>x</i> ialah gandaan 4}<br>Set R = {<i>x</i> : <i>x</i> ialah faktor bagi 20}<br>Senaraikan unsur bagi P, Q dan R dengan menggunakan tatatanda set.', qe: 'Given that the universal set ξ = {<i>x</i> : <i>x</i> is an integer, 1 ≤ <i>x</i> ≤ 25}.<br>Set P = {<i>x</i> : <i>x</i> is a perfect square}<br>Set Q = {<i>x</i> : <i>x</i> is a multiple of 4}<br>Set R = {<i>x</i> : <i>x</i> is a factor of 20}<br>List the elements of P, Q and R by using set notation.',
      sk: 'P = {1, 4, 9, 16, 25} <b>P1</b><br>Q = {4, 8, 12, 16, 20, 24} <b>P1</b><br>R = {1, 2, 4, 5, 10, 20} <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Seterusnya, cari set (P ∪ Q) ∩ R′ dan <i>n</i>[(P ∪ Q) ∩ R′].', qe: 'Hence, find set (P ∪ Q) ∩ R′ and <i>n</i>[(P ∪ Q) ∩ R′].',
      sk: '{8, 9, 12, 16, 24, 25} <b>P1</b><br>6 <b>P1</b>' }] },
  { id: 'T4B4-05', bhg: 'X', bab: 4, parts: [
    { l: '(a)', m: 3, aras: 'R', kon: 'Memahami', q: 'Diberi set semesta ξ = {<i>x</i> : 30 &lt; <i>x</i> &lt; 40, <i>x</i> ialah integer}.<br>Set P = {<i>x</i> : <i>x</i> ialah gandaan 4}<br>Set Q = {<i>x</i> : <i>x</i> ialah nombor yang mempunyai dua faktor sahaja}<br>Set R = {<i>x</i> : <i>x</i> ialah nombor ganjil}<br>Senaraikan semua unsur bagi set P, Q dan R dengan menggunakan tatatanda set.', qe: 'Given the universal set ξ = {<i>x</i> : 30 &lt; <i>x</i> &lt; 40, <i>x</i> is an integer}.<br>Set P = {<i>x</i> : <i>x</i> is a multiple of 4}<br>Set Q = {<i>x</i> : <i>x</i> is a number that has only two factors}<br>Set R = {<i>x</i> : <i>x</i> is an odd number}<br>List all the elements of set P, Q and R by using set notation.',
      sk: 'P = {32, 36} <b>P1</b><br>Q = {31, 37} <b>P1</b><br>R = {31, 33, 35, 37, 39} <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Lukis dan lengkapkan gambar rajah Venn yang mewakili set semesta ξ, set P, set Q dan set R.', qe: 'Draw and complete a Venn diagram representing the universal set ξ, set P, set Q and set R.', ruang: 60,
      sk: 'Q ⊂ R <b>P1</b><br>P tidak bersilang dengan Q dan R <b>P1</b><br>Semua unsur di kawasan betul (34 dan 38 di luar P, Q dan R) <b>P1</b>' }] },
  { id: 'T4B4-06', bhg: 'X', bab: 4, fig: 'T4B4_06', parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'SMK Bukit Indah telah mengadakan Minggu STEM. Semua murid Tingkatan 4 menyertai sekurang-kurangnya satu daripada aktiviti membina jambatan (J), pertandingan kapal terbang kertas (K) dan kuiz STEM (S). Maklumat penyertaan:<br>• ketiga-tiga aktiviti: 12 orang<br>• J dan K: 30 orang<br>• J dan S: 40 orang<br>• K dan S: 45 orang<br>• K: 95 orang<br>• J: 100 orang<br>• S sahaja: 6 orang<br>Lengkapkan gambar rajah Venn di atas berdasarkan maklumat yang diberi.', qe: 'SMK Bukit Indah held a STEM Week. All Form 4 students took part in at least one of the activities: bridge building (J), paper airplane competition (K) and STEM quiz (S). Participation information:<br>• all three activities: 12 students<br>• J and K: 30 students<br>• J and S: 40 students<br>• K and S: 45 students<br>• K: 95 students<br>• J: 100 students<br>• S only: 6 students<br>Complete the Venn diagram above based on the given information.',
      sk: 'J ∩ K sahaja: 18; J ∩ S sahaja: 28; K ∩ S sahaja: 33 <b>P1</b><br>J sahaja: 42; K sahaja: 32; S sahaja: 6 <b>P1</b>' },
    { l: '(b)', m: 1, aras: 'S', kon: 'Mengaplikasi', q: 'Hitung jumlah murid Tingkatan 4 di SMK Bukit Indah.', qe: 'Calculate the total number of Form 4 students in SMK Bukit Indah.',
      sk: '42 + 32 + 6 + 18 + 28 + 33 + 12 = 171 <b>N1</b>' },
    { l: '(c)', m: 1, aras: 'T', kon: 'Menganalisis', q: 'Hitung bilangan murid yang menyertai tepat satu aktiviti sahaja.', qe: 'Calculate the number of students who took part in exactly one activity.',
      sk: '42 + 32 + 6 = 80 <b>N1</b>' }] },
  { id: 'T4B4-07', bhg: 'X', bab: 4, parts: [
    { l: '(a)', m: 3, aras: 'R', kon: 'Memahami', q: 'Diberi set semesta ξ = {<i>x</i> : 1 ≤ <i>x</i> &lt; 13, <i>x</i> ialah integer positif}, set P = {<i>x</i> : <i>x</i> ialah gandaan 3}, set Q = {<i>x</i> : <i>x</i> ialah gandaan 4} dan set R = {<i>x</i> : <i>x</i> ialah faktor bagi 12}. Senaraikan semua unsur set P, Q dan R dengan menggunakan tatatanda set.', qe: 'Given the universal set ξ = {<i>x</i> : 1 ≤ <i>x</i> &lt; 13, <i>x</i> is a positive integer}, set P = {<i>x</i> : <i>x</i> is a multiple of 3}, set Q = {<i>x</i> : <i>x</i> is a multiple of 4} and set R = {<i>x</i> : <i>x</i> is a factor of 12}. List all the elements of sets P, Q and R by using set notation.',
      sk: 'P = {3, 6, 9, 12} <b>P1</b><br>Q = {4, 8, 12} <b>P1</b><br>R = {1, 2, 3, 4, 6, 12} <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Cari (P ∩ Q) ∪ R′ dan <i>n</i>[(P ∩ Q) ∪ R′].', qe: 'Find (P ∩ Q) ∪ R′ and <i>n</i>[(P ∩ Q) ∪ R′].',
      sk: '{5, 7, 8, 9, 10, 11, 12} <b>P1</b><br>7 <b>P1</b>' }] },
  { id: 'T4B4-08', bhg: 'X', bab: 4, parts: [
    { l: '(a)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Diberi set semesta ξ = {<i>x</i> : <i>x</i> ialah integer, 10 ≤ <i>x</i> ≤ 20}, F = {11, 12, 15, 18, 20}, G = {<i>x</i> : <i>x</i> ialah faktor bagi 60} dan H = {<i>x</i> : <i>x</i> ialah gandaan 4}. Lukis gambar rajah Venn untuk mewakili set ξ, F, G dan H.', qe: 'Given the universal set ξ = {<i>x</i> : <i>x</i> is an integer, 10 ≤ <i>x</i> ≤ 20}, F = {11, 12, 15, 18, 20}, G = {<i>x</i> : <i>x</i> is a factor of 60} and H = {<i>x</i> : <i>x</i> is a multiple of 4}. Draw a Venn diagram to represent sets ξ, F, G and H.', ruang: 60,
      sk: 'G = {10, 12, 15, 20}, H = {12, 16, 20} <b>P1</b><br>F ∩ G ∩ H = {12, 20}; 15 dalam F ∩ G sahaja <b>P1</b><br>11, 18 dalam F sahaja; 10 dalam G sahaja; 16 dalam H sahaja; 13, 14, 17, 19 di luar <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: '(i) Senaraikan unsur bagi F ∪ G′.<br>(ii) Cari <i>n</i>(F ∪ G′).', qe: '(i) List the elements of F ∪ G′.<br>(ii) Find <i>n</i>(F ∪ G′).',
      sk: '(i) {11, 12, 13, 14, 15, 16, 17, 18, 19, 20} <b>P1</b><br>(ii) 10 <b>P1</b>' }] },
  { id: 'T4B4-09', bhg: 'X', bab: 4, fig: 'T4B4_09', parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Gambar rajah Venn di atas menunjukkan bilangan unsur dalam set semesta ξ, set A, set B dan set C. Diberi <i>n</i>(ξ) = 48, cari nilai <i>x</i>.', qe: 'The Venn diagram above shows the number of elements in the universal set ξ, set A, set B and set C. Given <i>n</i>(ξ) = 48, find the value of <i>x</i>.',
      sk: '3<i>x</i> + 7 + 5 + 6 + 4 + <i>x</i> + 2 + 2<i>x</i> = 48 <b>K1</b><br><i>x</i> = 4 <b>N1</b>' },
    { l: '(b)', m: 2, aras: 'T', kon: 'Menganalisis', q: 'Seterusnya, cari <i>n</i>(A ∪ C)′.', qe: 'Hence, find <i>n</i>(A ∪ C)′.',
      sk: '7 + 2(4) <b>K1</b><br>15 <b>N1</b>' }] },
  { id: 'T4B4-10', bhg: 'X', bab: 4, fig: 'T4B4_10', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Gambar rajah Venn di atas menunjukkan set P, set Q dan set R dengan keadaan set semesta ξ = P ∪ Q ∪ R. Lorek set P ∩ Q.', qe: 'The Venn diagram above shows set P, set Q and set R such that the universal set ξ = P ∪ Q ∪ R. Shade the set P ∩ Q.',
      sk: 'Kawasan sepunya P dan Q (termasuk bahagian yang berada dalam R) dilorek <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Menganalisis', q: 'Lorek set (Q′ ∪ R) ∩ P.', qe: 'Shade the set (Q′ ∪ R) ∩ P.',
      sk: 'Kawasan P sahaja, P ∩ R sahaja dan P ∩ Q ∩ R dilorek <b>P2</b><br>(iaitu semua kawasan P kecuali bahagian P ∩ Q yang di luar R)<br>Nota: lorek dua daripada tiga kawasan dengan betul, beri <b>P1</b>' }] },
  { id: 'T4B4-11', bhg: 'X', bab: 4, parts: [
    { l: '(a)', m: 2, aras: 'T', kon: 'Menganalisis', q: 'Satu tinjauan dijalankan terhadap 40 orang murid Tingkatan 4 Cemerlang tentang alat peranti yang dimiliki, iaitu tablet (P), telefon pintar (Q) dan komputer riba (R).<br>• 15 orang memiliki tablet<br>• 18 orang memiliki telefon pintar<br>• 17 orang memiliki komputer riba<br>• 7 orang memiliki tablet dan telefon pintar<br>• 6 orang memiliki telefon pintar dan komputer riba<br>• 3 orang memiliki ketiga-tiga alat peranti<br>• Bilangan murid yang memiliki telefon pintar sahaja ialah dua kali bilangan murid yang memiliki komputer riba sahaja.<br>Lukis gambar rajah Venn untuk mewakili maklumat di atas.', qe: 'A survey was carried out on 40 Form 4 Cemerlang students about the gadgets they own, namely tablets (P), smartphones (Q) and laptops (R).<br>• 15 students have tablets<br>• 18 students have smartphones<br>• 17 students have laptops<br>• 7 students have tablets and smartphones<br>• 6 students have smartphones and laptops<br>• 3 students have all three gadgets<br>• The number of students who have smartphones only is twice the number of students who have laptops only.<br>Draw a Venn diagram to represent the information above.', ruang: 60,
      sk: 'P ∩ Q ∩ R = 3, P ∩ Q sahaja = 4, Q ∩ R sahaja = 3, Q sahaja = 8, R sahaja = 4 <b>P1</b><br>P ∩ R sahaja = 7, P sahaja = 1, di luar = 10 <b>P1</b>' },
    { l: '(b)', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Nyatakan<br>(i) bilangan murid yang memiliki telefon pintar sahaja,<br>(ii) bilangan murid yang memiliki tablet dan komputer riba,<br>(iii) bilangan murid yang memiliki tablet sahaja,<br>(iv) bilangan murid yang tidak memiliki tablet, telefon pintar atau komputer riba.', qe: 'State<br>(i) the number of students who have smartphones only,<br>(ii) the number of students who have tablets and laptops,<br>(iii) the number of students who have tablets only,<br>(iv) the number of students who do not have a tablet, smartphone or laptop.',
      sk: '(i) 8 <b>P1</b><br>(ii) 10 <b>P1</b><br>(iii) 1 <b>P1</b><br>(iv) 10 <b>P1</b>' }] }
);

/* ---------- rajah: graf (rangkaian) berpemberat ---------- */
function bsGraf(o) {
  const N = o.n, W = o.w || 260, H = o.h || 180;
  let h = `<svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${o.alt}"><defs><marker id="ah${o.id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs><g stroke="currentColor" stroke-width="1.8" fill="none">`;
  let t = '';
  (o.e || []).forEach(([a, b, w, d]) => {
    let [x1, y1] = N[a], [x2, y2] = N[b];
    if (d) { const L = Math.hypot(x2 - x1, y2 - y1); x2 -= (x2 - x1) / L * 7; y2 -= (y2 - y1) / L * 7; }
    h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${d ? ` marker-end="url(#ah${o.id})"` : ''}/>`;
    if (w !== undefined && w !== '') { const mx = (N[a][0] + N[b][0]) / 2, my = (N[a][1] + N[b][1]) / 2, dx = N[b][1] - N[a][1], dy = N[a][0] - N[b][0], L = Math.hypot(dx, dy) || 1; t += `<text x="${(mx + dx / L * 10).toFixed(1)}" y="${(my + dy / L * 10 + 4).toFixed(1)}" text-anchor="middle">${w}</text>`; }
  });
  h += `</g><g ${BS_T4T}>${t}`;
  Object.entries(N).forEach(([k, [x, y, lx, ly]]) => { h += `<circle cx="${x}" cy="${y}" r="4"/><text x="${x + (lx ?? 7)}" y="${y + (ly ?? -7)}" font-style="italic" font-weight="700">${k}</text>`; });
  return h + '</g></svg>';
}
Object.assign(BS_FIG, {
  T4B5_01: bsGraf({ id: 1, w: 300, h: 170, alt: 'Graf tak terarah berpemberat: K-L 4, K-M 7, L-M 2.5, L-N 6, M-N 3, M-R 5, N-R 2, N-S 8, R-S 4.5 (km)',
    n: { K: [25, 90, -14, 4], L: [95, 30], M: [110, 130, -4, 20], N: [175, 60], R: [200, 140, 4, 16], S: [275, 85, 6, 4] },
    e: [['K', 'L', '4 km'], ['K', 'M', '7 km'], ['L', 'M', '2.5 km'], ['L', 'N', '6 km'], ['M', 'N', '3 km'], ['M', 'R', '5 km'], ['N', 'R', '2 km'], ['N', 'S', '8 km'], ['R', 'S', '4.5 km']] }),
  T4B5_04: bsGraf({ id: 4, w: 300, h: 180, alt: 'Graf tak terarah berpemberat dengan bucu P, Q, R, S, T, U; P-Q 6, P-R 9, Q-R 4, Q-S 7, R-S 3, R-T 8, S-T 5, S-U 10, T-U 2 (minit)',
    n: { P: [25, 90, -14, 4], Q: [100, 25], R: [100, 155, -4, 18], S: [180, 90, 0, -9], T: [230, 155, 4, 16], U: [280, 60] },
    e: [['P', 'Q', 6], ['P', 'R', 9], ['Q', 'R', 4], ['Q', 'S', 7], ['R', 'S', 3], ['R', 'T', 8], ['S', 'T', 5], ['S', 'U', 10], ['T', 'U', 2]] }),
  T4B5_08: bsGraf({ id: 8, w: 340, h: 150, alt: 'Perjalanan Aisyah: TK ke MT 8 km, MT ke TT 17 km, TT ke TK 21 km. Perjalanan Danial: TK ke AA 20 km, AA ke TT 6 km, TT ke TK 24 km melalui jalan lain',
    n: { TK: [20, 120, -10, 18], MT: [75, 30], TT: [140, 120, -6, 18], 'TK ': [195, 120, -10, 18], AA: [255, 30], 'TT ': [320, 120, -14, 18] },
    e: [['TK', 'MT', '8 km', 1], ['MT', 'TT', '17 km', 1], ['TT', 'TK', '21 km', 1], ['TK ', 'AA', '20 km', 1], ['AA', 'TT ', '6 km', 1], ['TT ', 'TK ', '24 km', 1]] })
});

/* ================= BAB 5 · RANGKAIAN DALAM TEORI GRAF ================= */
BS_T4.push(
  { id: 'T4B5-01', bhg: 'X', bab: 5, fig: 'T4B5_01', parts: [
    { l: '(a)', m: 3, aras: 'S', kon: 'Menganalisis', q: 'Graf di atas menunjukkan kedudukan rumah Kamal (K), rumah rakan-rakannya L, M, N dan R, serta sekolah (S). Kamal perlu mengambil setiap rakannya sekali sahaja sebelum ke sekolah. Tentukan laluan dan hitung jarak terpendek, dalam km, bermula dari rumah Kamal dan berakhir di sekolah.', qe: 'The graph above shows the positions of Kamal\'s house (K), his friends\' houses L, M, N and R, and the school (S). Kamal has to pick up each friend exactly once before going to school. Determine the route and calculate the shortest distance, in km, starting from Kamal\'s house and ending at the school.',
      sk: 'K → L → M → N → R → S <b>K1</b><br>4 + 2.5 + 3 + 2 + 4.5 <b>K1</b><br>16 km <b>N1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Kamal dihantar oleh ayahnya dengan kereta pada purata laju 48 km j⁻¹. Jika mereka bertolak pada pukul 7.40 pagi melalui laluan di (a), pada pukul berapakah mereka sampai di sekolah?', qe: 'Kamal is driven by his father at an average speed of 48 km h⁻¹. If they leave at 7.40 a.m. using the route in (a), at what time do they arrive at the school?',
      sk: 'FR(16|48) jam atau 20 minit <b>K1</b><br>8.00 pagi <b>N1</b>' }] },
  { id: 'T4B5-02', bhg: 'X', bab: 5, parts: [
    { l: '(a)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Jadual menunjukkan jarak laluan sehala yang boleh dilalui oleh bas sekolah dari Taman Bayu (B) ke SMK Harapan (H).<br>B → L: 10 km; B → A: 14 km; L → C: 4 km; L → D: 7 km; C → D: 2 km; D → H: 15 km; A → H: 20 km<br>Lukis satu graf terarah dan berpemberat berdasarkan maklumat di atas.', qe: 'The table shows the distances of one-way routes that a school bus can use from Taman Bayu (B) to SMK Harapan (H).<br>B → L: 10 km; B → A: 14 km; L → C: 4 km; L → D: 7 km; C → D: 2 km; D → H: 15 km; A → H: 20 km<br>Draw a directed and weighted graph based on the information above.', ruang: 60,
      sk: 'Semua 6 bucu dan 7 tepi dilukis betul <b>P1</b><br>Semua pemberat ditulis betul <b>P1</b><br>Semua arah betul <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'T', kon: 'Menganalisis', q: 'Berdasarkan graf di (a), tentukan laluan sehala yang terpendek dari B ke H dan nyatakan jaraknya.', qe: 'Based on the graph in (a), determine the shortest one-way route from B to H and state its distance.',
      sk: 'B → L → C → D → H <b>N1</b><br>31 km <b>N1</b>' }] },
  { id: 'T4B5-03', bhg: 'X', bab: 5, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Maklumat berikut menunjukkan set bucu, V, dan set tepi, E, bagi suatu graf.<br>V = {A, B, C, D, E}<br>E = {(A, B), (A, C), (B, C), (B, D), (C, D), (D, D), (D, E), (D, E)}<br>Lukis graf tersebut.', qe: 'The following information shows the set of vertices, V, and the set of edges, E, of a graph.<br>V = {A, B, C, D, E}<br>E = {(A, B), (A, C), (B, C), (B, D), (C, D), (D, D), (D, E), (D, E)}<br>Draw the graph.', ruang: 50,
      sk: 'Graf dengan 5 bucu dan tepi betul <b>P1</b><br>Gelung di D dan dua tepi berbilang antara D dan E <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Memahami', q: 'Seterusnya, nyatakan darjah bucu D dan hasil tambah darjah graf itu.', qe: 'Hence, state the degree of vertex D and the sum of degrees of the graph.',
      sk: 'd(D) = 6 <b>P1</b><br>Hasil tambah darjah = 16 <b>P1</b>' }] },
  { id: 'T4B5-04', bhg: 'X', bab: 5, fig: 'T4B5_04', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Graf di atas menunjukkan enam lokasi pertandingan dalam satu hari sukan. Pemberat ialah masa perjalanan, dalam minit, antara dua lokasi. Nyatakan hasil tambah darjah graf itu.', qe: 'The graph above shows six competition venues on a sports day. The weight is the travelling time, in minutes, between two venues. State the sum of degrees of the graph.',
      sk: '18 <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'T', kon: 'Menganalisis', q: 'Pihak sekolah ingin memasang talian interkom yang menghubungkan semua lokasi mengikut tepi graf, dengan jumlah pemberat yang paling minimum. Lukis pokok yang mewakili pemasangan itu dan nyatakan jumlah pemberatnya.', qe: 'The school wants to install intercom lines connecting all the venues along the edges of the graph, with the minimum total weight. Draw the tree representing the installation and state its total weight.', ruang: 50,
      sk: 'Pokok dengan tepi T–U, R–S, Q–R, S–T dan P–Q <b>P2</b><br>Jumlah pemberat = 20 <b>N1</b>' }] },
  { id: 'T4B5-05', bhg: 'X', bab: 5, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Tambang bas antara beberapa tempat adalah seperti berikut.<br>P, Q: RM3.50; Q, R: RM4.80; P, R: RM2.60; P, S: RM2.10; S, T: RM3.90<br>Lukis satu graf berpemberat dan tidak terarah berdasarkan maklumat di atas.', qe: 'The bus fares between several places are as follows.<br>P, Q: RM3.50; Q, R: RM4.80; P, R: RM2.60; P, S: RM2.10; S, T: RM3.90<br>Draw a weighted and undirected graph based on the information above.', ruang: 50,
      sk: 'Semua bucu dan tepi betul <b>P1</b><br>Semua pemberat betul <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Menganalisis', q: 'Seterusnya, lukis satu pokok daripada graf di (a) yang mempunyai jumlah tambang yang minimum. Nyatakan jumlah tambang itu.', qe: 'Hence, draw a tree from the graph in (a) that has the minimum total fare. State the total fare.', ruang: 40,
      sk: 'Pokok tanpa tepi Q–R <b>P1</b><br>RM12.10 <b>N1</b>' }] },
  { id: 'T4B5-06', bhg: 'X', bab: 5, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Restoran Mak Teh (A) menyediakan perkhidmatan penghantaran makanan. Jarak antara restoran dan beberapa rumah pelanggan, B, C dan D, adalah seperti berikut.<br>(A, B): 9 km; (A, C): 13 km; (A, D): 7 km; (C, D): 5 km<br>Lukis satu graf berpemberat dan tak terarah untuk menunjukkan rangkaian lokasi itu.', qe: 'Restoran Mak Teh (A) provides a food delivery service. The distances between the restaurant and several customers\' houses, B, C and D, are as follows.<br>(A, B): 9 km; (A, C): 13 km; (A, D): 7 km; (C, D): 5 km<br>Draw a weighted and undirected graph to show the network of the locations.', ruang: 45,
      sk: 'Semua bucu dan tepi betul <b>P1</b><br>Semua pemberat betul <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'T', kon: 'Menganalisis', q: 'Seorang penghantar baru sahaja tiba di rumah B. Dia menerima pesanan baharu daripada C dan perlu kembali ke restoran untuk mengambil makanan sebelum ke rumah C. Hitung jarak terpendek, dalam km, yang dilalui oleh penghantar itu dari B ke C.', qe: 'A rider has just arrived at house B. He receives a new order from C and has to go back to the restaurant to collect the food before going to house C. Calculate the shortest distance, in km, travelled by the rider from B to C.',
      sk: 'B → A → D → C atau 9 + 7 + 5 <b>K1</b><br>21 km <b>N1</b>' }] },
  { id: 'T4B5-07', bhg: 'Y', bab: 5, babs: [5], fig: 'T4B5_08', parts: [
    { l: '(a)', m: 4, aras: 'S', kon: 'Menganalisis', q: 'Aisyah bercuti di Port Dickson. Jarak antara beberapa lokasi ialah: Teluk Kemang (TK) – Muzium (MT) 8 km; MT – Taman Tema (TT) 17 km; TK – Akuarium (AA) 20 km; AA – TT 6 km; TK – Medan Ikan Bakar (IB) 12 km; IB – TT 7 km; TK – TT 21 km.<br>Lukis graf berpemberat dan tak terarah bagi maklumat ini. Seterusnya, tentukan jarak terpendek dari TK ke TT.', qe: 'Aisyah is on holiday in Port Dickson. The distances between several locations are: Teluk Kemang (TK) – Museum (MT) 8 km; MT – Theme Park (TT) 17 km; TK – Aquarium (AA) 20 km; AA – TT 6 km; TK – Fish Market (IB) 12 km; IB – TT 7 km; TK – TT 21 km.<br>Draw a weighted and undirected graph for this information. Hence, determine the shortest distance from TK to TT.', ruang: 50,
      sk: 'Graf dengan 5 bucu, 7 tepi dan pemberat betul <b>P2</b><br>TK → IB → TT <b>K1</b><br>19 km <b>N1</b>' },
    { l: '(b)', m: 5, aras: 'T', kon: 'Mengaplikasi', q: 'Rajah di atas menunjukkan perjalanan Aisyah dan Danial pada hari kedua. Kedua-dua kereta menggunakan petrol RON95 bagi perjalanan pergi ke TT dan petrol RON97 bagi perjalanan pulang ke TK. Kos petrol bagi perjalanan Aisyah ialah RM9.75 dan bagi Danial ialah RM10.68.<br>(i) Bentukkan dua persamaan linear bagi situasi ini, dengan <i>x</i> ialah kos RON95 per km dan <i>y</i> ialah kos RON97 per km.<br>(ii) Hitung kos petrol RON95 dan RON97 per km.', qe: 'The diagram above shows the journeys of Aisyah and Danial on the second day. Both cars used RON95 petrol for the trip to TT and RON97 petrol for the return trip to TK. The petrol cost for Aisyah\'s journey is RM9.75 and for Danial\'s is RM10.68.<br>(i) Form two linear equations for this situation, where <i>x</i> is the cost of RON95 per km and <i>y</i> is the cost of RON97 per km.<br>(ii) Calculate the cost of RON95 and RON97 petrol per km.',
      sk: '(i) 25<i>x</i> + 21<i>y</i> = 9.75 <b>P1</b><br>26<i>x</i> + 24<i>y</i> = 10.68 <b>P1</b><br>(ii) Kaedah penghapusan/penggantian yang betul <b>K1</b><br><i>x</i> = RM0.18 <b>N1</b><br><i>y</i> = RM0.25 <b>N1</b>' }] }
);

/* ---------- rajah: rantau ketaksamaan linear (grid + garis; d = garis putus-putus) ---------- */
function bsKt(o) {
  const s = o.s || 20, [x0, x1] = o.x, [y0, y1] = o.y, X = x => 20 + (x - x0) * s, Y = y => 20 + (y1 - y) * s;
  let h = bsGrid({ s, x: o.x, y: o.y, alt: o.alt, poly: o.r ? [{ p: o.r, f: .3 }] : [] }).replace('</svg>', '');
  h = h.replace(/(<polygon[^>]*) stroke="currentColor" stroke-width="1.8"/, '$1 stroke="none"');
  (o.ln || []).forEach(([a, b, c, d, dash, lb, lx, ly]) => {
    h += `<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="currentColor" stroke-width="2"${dash ? ' stroke-dasharray="6 4"' : ''}/>`;
    if (lb) h += `<text x="${X(lx)}" y="${Y(ly)}" ${BS_T4T} font-style="italic">${lb}</text>`;
  });
  return h + '</svg>';
}
Object.assign(BS_FIG, {
  T4B6_01: bsKt({ x: [0, 7], y: [0, 7], alt: 'Rantau berlorek berbentuk segi tiga dengan bucu (0.5, 1), (5, 1) dan (2, 4), dibatasi garis y = 2x, x + y = 6 dan garis putus-putus y = 1', r: [[0.5, 1], [5, 1], [2, 4]],
    ln: [[0, 0, 3.5, 7, 0, 'y = 2x', 3.6, 6.6], [0, 6, 6, 0, 0, 'x + y = 6', 5, 1.6], [0, 1, 7, 1, 1]] }),
  T4B6_05: bsKt({ x: [0, 8], y: [0, 8], alt: 'Rantau berlorek segi tiga dengan bucu (0, 6), (3, 3) dan (6, 6), dibatasi garis x + y = 6, garis putus-putus y = x dan garis putus-putus y = 6', r: [[0, 6], [3, 3], [6, 6]],
    ln: [[0, 0, 8, 8, 1, 'y = x', 6.6, 7.6], [0, 6, 6, 0, 0], [0, 6, 8, 6, 1]] }),
  T4B6_06: bsKt({ x: [-5, 4], y: [-5, 7], s: 18, alt: 'Satah Cartes kosong dengan grid, x dari −5 hingga 4 dan y dari −5 hingga 7' })
});

/* ================= BAB 6 · KETAKSAMAAN LINEAR DALAM DUA PEMBOLEH UBAH ================= */
BS_T4.push(
  { id: 'T4B6-01', bhg: 'X', bab: 6, fig: 'T4B6_01', parts: [
    { l: '', m: 3, aras: 'R', kon: 'Memahami', q: 'Tulis tiga ketaksamaan yang mentakrifkan rantau berlorek dalam rajah di atas.', qe: 'Write three inequalities that define the shaded region in the diagram above.',
      sk: '<i>y</i> &gt; 1 <b>P1</b><br><i>y</i> ≤ 2<i>x</i> <b>P1</b><br><i>x</i> + <i>y</i> ≤ 6 <b>P1</b>' }] },
  { id: 'T4B6-02', bhg: 'X', bab: 6, parts: [
    { l: '', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Puan Liza menerima tempahan <i>x</i> biji kek jenis P dan <i>y</i> biji kek jenis Q. Kek P memerlukan 25 minit untuk dibakar dan 15 minit untuk dihias. Kek Q memerlukan 40 minit untuk dibakar dan 20 minit untuk dihias. Syarat-syarat penghasilan kek ialah:<br>I Jumlah masa membakar tidak lebih daripada 400 minit.<br>II Jumlah masa menghias sekurang-kurangnya 180 minit.<br>III Nisbah bilangan kek P kepada bilangan kek Q tidak kurang daripada 3 : 2.<br>Tulis tiga ketaksamaan linear yang mewakili syarat-syarat di atas.', qe: 'Puan Liza received an order for <i>x</i> type P cakes and <i>y</i> type Q cakes. A type P cake needs 25 minutes to bake and 15 minutes to decorate. A type Q cake needs 40 minutes to bake and 20 minutes to decorate. The conditions for making the cakes are:<br>I The total baking time is not more than 400 minutes.<br>II The total decorating time is at least 180 minutes.<br>III The ratio of the number of type P cakes to the number of type Q cakes is not less than 3 : 2.<br>Write three linear inequalities that represent the conditions above.',
      sk: '25<i>x</i> + 40<i>y</i> ≤ 400 atau setara <b>P1</b><br>15<i>x</i> + 20<i>y</i> ≥ 180 atau setara <b>P1</b><br>2<i>x</i> ≥ 3<i>y</i> atau <i>y</i> ≤ FR(2|3)<i>x</i> <b>P1</b>' }] },
  { id: 'T4B6-03', bhg: 'Y', bab: 6, parts: [
    { l: '(a)', m: 3, aras: 'R', kon: 'Mengaplikasi', q: 'Puan Aida ingin membeli <i>x</i> pasu pokok kaktus dan <i>y</i> pasu pokok orkid. Harga sepasu kaktus ialah RM8 dan sepasu orkid ialah RM12. Dia mempunyai RM480 untuk dibelanjakan. Bilangan pasu yang dibeli mesti sekurang-kurangnya 30 dan bilangan pasu kaktus tidak melebihi bilangan pasu orkid. Tulis tiga ketaksamaan linear, selain <i>x</i> ≥ 0 dan <i>y</i> ≥ 0, yang mewakili pembelian Puan Aida.', qe: 'Puan Aida wants to buy <i>x</i> pots of cactus and <i>y</i> pots of orchids. The price of a pot of cactus is RM8 and a pot of orchid is RM12. She has RM480 to spend. The number of pots bought must be at least 30 and the number of cactus pots does not exceed the number of orchid pots. Write three linear inequalities, other than <i>x</i> ≥ 0 and <i>y</i> ≥ 0, that represent Puan Aida\'s purchase.',
      sk: '8<i>x</i> + 12<i>y</i> ≤ 480 atau 2<i>x</i> + 3<i>y</i> ≤ 120 <b>P1</b><br><i>x</i> + <i>y</i> ≥ 30 <b>P1</b><br><i>x</i> ≤ <i>y</i> <b>P1</b>' },
    { l: '(b)', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Menggunakan skala 2 cm kepada 10 pasu pada kedua-dua paksi, lukis dan lorek rantau yang memuaskan sistem ketaksamaan di (a).', qe: 'Using a scale of 2 cm to 10 pots on both axes, draw and shade the region that satisfies the system of inequalities in (a).', ruang: 110,
      sk: 'Paksi dengan skala seragam <b>P1</b><br>Garis 2<i>x</i> + 3<i>y</i> = 120, <i>x</i> + <i>y</i> = 30 dan <i>y</i> = <i>x</i> dilukis betul <b>K1</b> (sekurang-kurangnya dua garis betul)<br>Ketiga-tiga garis betul <b>K1</b><br>Rantau berlorek betul (dibatasi oleh ketiga-tiga garis, sisi empat dengan bucu (0, 30), (15, 15), (24, 24) dan (0, 40)) <b>N1</b>' },
    { l: '(c)', m: 2, aras: 'T', kon: 'Menganalisis', q: 'Daripada graf, cari bilangan minimum dan bilangan maksimum pasu kaktus yang boleh dibeli jika Puan Aida membeli 25 pasu orkid.', qe: 'From the graph, find the minimum and maximum number of cactus pots that can be bought if Puan Aida buys 25 pots of orchids.',
      sk: 'Minimum: 5 pasu <b>N1</b><br>Maksimum: 22 pasu <b>N1</b>' }] },
  { id: 'T4B6-04', bhg: 'X', bab: 6, parts: [
    { l: '(a)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Restoran Seri Pagi menjual <i>x</i> set nasi lemak dan <i>y</i> set mi goreng. Harga satu set nasi lemak ialah RM8 dan satu set mi goreng ialah RM6. Syarat jualan pada suatu hari ialah:<br>I Jumlah set yang dijual selebih-lebihnya 50 set.<br>II Bilangan set mi goreng sekurang-kurangnya dua kali bilangan set nasi lemak.<br>III Jumlah jualan minimum ialah RM300.<br>Tulis tiga ketaksamaan linear, selain <i>x</i> ≥ 0 dan <i>y</i> ≥ 0, yang memenuhi syarat di atas.', qe: 'Restoran Seri Pagi sells <i>x</i> sets of nasi lemak and <i>y</i> sets of fried noodles. The price of a set of nasi lemak is RM8 and a set of fried noodles is RM6. The sales conditions on a day are:<br>I The total number of sets sold is at most 50.<br>II The number of sets of fried noodles is at least twice the number of sets of nasi lemak.<br>III The minimum total sales is RM300.<br>Write three linear inequalities, other than <i>x</i> ≥ 0 and <i>y</i> ≥ 0, that satisfy the conditions above.',
      sk: '<i>x</i> + <i>y</i> ≤ 50 <b>P1</b><br><i>y</i> ≥ 2<i>x</i> <b>P1</b><br>8<i>x</i> + 6<i>y</i> ≥ 300 atau setara <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'T', kon: 'Menilai', q: 'Pada suatu hari, restoran itu menjual 10 set nasi lemak dan 30 set mi goreng. Adakah jualan itu memenuhi semua syarat? Berikan alasan anda.', qe: 'On one day, the restaurant sold 10 sets of nasi lemak and 30 sets of fried noodles. Do the sales satisfy all the conditions? Give your reason.',
      sk: '8(10) + 6(30) = 260 <b>K1</b><br>Tidak, kerana jumlah jualan RM260 kurang daripada RM300 <b>N1</b>' }] },
  { id: 'T4B6-05', bhg: 'X', bab: 6, fig: 'T4B6_05', parts: [
    { l: '', m: 3, aras: 'S', kon: 'Memahami', q: 'Rajah di atas menunjukkan rantau berlorek yang memuaskan tiga ketaksamaan linear bagi bilangan peserta lelaki, <i>x</i>, dan bilangan peserta perempuan, <i>y</i>, dalam satu bengkel keusahawanan. Nyatakan tiga ketaksamaan yang mentakrifkan rantau berlorek itu, selain <i>x</i> ≥ 0 dan <i>y</i> ≥ 0.', qe: 'The diagram above shows the shaded region that satisfies three linear inequalities for the number of male participants, <i>x</i>, and the number of female participants, <i>y</i>, in an entrepreneurship workshop. State three inequalities that define the shaded region, other than <i>x</i> ≥ 0 and <i>y</i> ≥ 0.',
      sk: '<i>y</i> &lt; 6 <b>P1</b><br><i>y</i> &gt; <i>x</i> <b>P1</b><br><i>x</i> + <i>y</i> ≥ 6 <b>P1</b>' }] },
  { id: 'T4B6-06', bhg: 'X', bab: 6, fig: 'T4B6_06', parts: [
    { l: '', m: 5, aras: 'S', kon: 'Mengaplikasi', q: 'Pada satah Cartes di atas, lukis dan lorek rantau yang memuaskan ketiga-tiga ketaksamaan <i>y</i> ≤ <i>x</i> + 4, <i>x</i> &lt; 2 dan <i>y</i> ≥ −<i>x</i> − 2.', qe: 'On the Cartesian plane above, draw and shade the region that satisfies all three inequalities <i>y</i> ≤ <i>x</i> + 4, <i>x</i> &lt; 2 and <i>y</i> ≥ −<i>x</i> − 2.',
      sk: 'Garis <i>y</i> = <i>x</i> + 4 dilukis betul (garis penuh) <b>K1</b><br>Garis <i>y</i> = −<i>x</i> − 2 dilukis betul (garis penuh) <b>K1</b><br>Garis <i>x</i> = 2 dilukis betul (garis putus-putus) <b>K1</b><br>Rantau berlorek betul: segi tiga dengan bucu (−3, 1), (2, 6) dan (2, −4) <b>N2</b>' }] },
  { id: 'T4B6-07', bhg: 'X', bab: 6, parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Sebuah pasar raya memilih selebih-lebihnya 25 orang pelanggan setiap hari untuk cabutan bertuah. Bilangan pelanggan perempuan, <i>x</i>, mesti sekurang-kurangnya dua kali bilangan pelanggan lelaki, <i>y</i>. Tulis dua ketaksamaan linear, selain <i>x</i> ≥ 0 dan <i>y</i> ≥ 0, yang mewakili syarat pemilihan itu.', qe: 'A supermarket selects at most 25 customers every day for a lucky draw. The number of female customers, <i>x</i>, must be at least twice the number of male customers, <i>y</i>. Write two linear inequalities, other than <i>x</i> ≥ 0 and <i>y</i> ≥ 0, that represent the selection conditions.',
      sk: '<i>x</i> + <i>y</i> ≤ 25 <b>P1</b><br><i>x</i> ≥ 2<i>y</i> <b>P1</b>' },
    { l: '(b)', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Menggunakan skala 2 cm kepada 5 orang pelanggan pada kedua-dua paksi, lukis dan lorek rantau yang memuaskan sistem ketaksamaan linear di (a).', qe: 'Using a scale of 2 cm to 5 customers on both axes, draw and shade the region that satisfies the system of linear inequalities in (a).', ruang: 100,
      sk: 'Paksi dengan skala seragam <b>P1</b><br>Garis <i>x</i> + <i>y</i> = 25 dilukis betul <b>K1</b><br>Garis <i>x</i> = 2<i>y</i> dilukis betul <b>K1</b><br>Rantau berlorek betul: segi tiga dengan bucu (0, 0), (25, 0) dan (FR(50|3), FR(25|3)) <b>N1</b>' }] }
);

/* ================= BAB 7 · GRAF GERAKAN ================= */
const BS_T4i = s => `<tspan font-style="italic">${s}</tspan>`;
Object.assign(BS_FIG, {
  T4B7_01: bsLine({ w: 260, h: 160, xm: 68, ym: 68, p: [[0, 40], [30, 16], [45, 16], [60, 61]], gx: [[30, 16], [45, 16], [60, 61]], gy: [[30, 16], [60, 61]], tx: [[30], [45], [60]], ty: [[16], [40], [61]], xl: 'Masa (s)', yl: 'Laju (m s⁻¹)', alt: 'Graf laju-masa motosikal: 40 ke 16 m/s dalam 30 s, seragam 16 m/s hingga 45 s, kemudian meningkat ke 61 m/s pada 60 s' }),
  T4B7_02: bsLine({ w: 260, h: 160, xm: 68, ym: 80, p: [[0, 0], [20, 30], [32, 30], [60, 72]], gx: [[20, 30], [32, 30], [60, 72]], gy: [[32, 30], [60, 72]], tx: [[20, BS_T4i('t')], [32, BS_T4i('t') + ' + 12'], [60, '3' + BS_T4i('t')]], ty: [[30], [72]], xl: 'Masa (minit)', yl: 'Jarak (km)', alt: 'Graf jarak-masa: 30 km pada masa t, pegun hingga t + 12, kemudian 72 km pada masa 3t' }),
  T4B7_03: bsLine({ w: 260, h: 160, xm: 155, ym: 8000, p: [[0, 0], [60, 4800], [100, 4800], [140, 7000]], gx: [[60, 4800], [100, 4800], [140, 7000]], gy: [[100, 4800], [140, 7000]], tx: [[60], [100], [140]], ty: [[4800], [7000, BS_T4i('y')]], xl: 'Masa (minit)', yl: 'Jarak (m)', alt: 'Graf jarak-masa basikal: 4800 m pada minit ke-60, pegun hingga minit ke-100, kemudian y m pada minit ke-140' }),
  T4B7_04: bsLine({ w: 250, h: 150, xm: 22, ym: 28, p: [[0, 8], [6, 24], [15, 24], [20, 0]], gx: [[6, 24], [15, 24]], gy: [[15, 24]], tx: [[6], [15], [20]], ty: [[8, BS_T4i('p')], [24]], xl: 'Masa (s)', yl: 'Laju (m s⁻¹)', alt: 'Graf laju-masa zarah: p m/s pada 0 s ke 24 m/s pada 6 s, seragam hingga 15 s, kemudian 0 pada 20 s' }),
  T4B7_05: bsLine({ w: 250, h: 150, xm: 23, ym: 135, p: [[0, 0], [5, 30], [12, 30], [20, 120]], gx: [[5, 30], [12, 30], [20, 120]], gy: [[12, 30], [20, 120]], tx: [[5], [12], [20, BS_T4i('x')]], ty: [[30], [120]], xl: 'Masa (s)', yl: 'Jarak (m)', alt: 'Graf jarak-masa zarah: 30 m pada 5 s, pegun hingga 12 s, kemudian 120 m pada x s' }),
  T4B7_06: bsLine({ w: 260, h: 160, xm: 17, ym: 112, p: [[0, 0], [6, 50], [9, 50], [15, 100]], gx: [[6, 50], [9, 50], [13, 100], [15, 100]], gy: [[6, 50], [15, 100]], tx: [[6], [9], [13], [15]], ty: [[50], [100]], xl: 'Masa (s)', yl: 'Jarak (m)', alt: 'Graf jarak-masa larian 100 m: OE (Haikal) dari 0 ke 100 m pada 13 s; OABC (Irfan) 50 m pada 6 s, pegun hingga 9 s, 100 m pada 15 s' })
    .replace('</svg>', '') + '',
  T4B7_07: bsLine({ w: 260, h: 160, xm: 56, ym: 68, p: [[0, 0], [10, 18], [25, 18], [50, 60]], gx: [[10, 18], [25, 18], [50, 60]], gy: [[25, 18], [50, 60]], tx: [[10], [25], [50, BS_T4i('t')]], ty: [[18], [60]], xl: 'Masa (minit)', yl: 'Jarak (km)', alt: 'Graf jarak-masa penghantaran: 18 km pada minit ke-10, pegun hingga minit ke-25, kemudian 60 km pada minit ke-t' }),
  T4B7_08: bsLine({ w: 260, h: 150, xm: 62, ym: 42, p: [[0, 0], [12, 36], [48, 36], [56, 0]], gx: [[12, 36], [48, 36]], gy: [[48, 36]], tx: [[12], [48], [56]], ty: [[36]], xl: 'Masa (minit)', yl: 'Laju (km j⁻¹)', alt: 'Graf laju-masa motosikal: 0 ke 36 km/j dalam 12 minit, seragam hingga minit ke-48, berhenti pada minit ke-56' })
});
/* graf larian: tambah garis OE (Haikal) dan label */
(() => {
  const W = 260, H = 160, L = 34, Bt = 26, R = 12, T = 12, pw = W - L - R, ph = H - Bt - T, X = t => L + t / 17 * pw, Y = v => T + ph - v / 112 * ph;
  BS_FIG.T4B7_06 += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(13)}" y2="${Y(100)}" stroke="currentColor" stroke-width="2.2"/><g ${BS_T4T} font-style="italic"><text x="${X(13) - 4}" y="${Y(100) - 5}">E</text><text x="${X(6) - 4}" y="${Y(50) - 6}">A</text><text x="${X(9)}" y="${Y(50) - 6}">B</text><text x="${X(15) + 3}" y="${Y(100) - 5}">C</text></g></svg>`;
})();

BS_T4.push(
  { id: 'T4B7-01', bhg: 'X', bab: 7, fig: 'T4B7_01', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Rajah di atas menunjukkan graf laju-masa bagi pergerakan sebuah motosikal. Nyatakan tempoh masa, dalam s, motosikal itu bergerak dengan laju seragam.', qe: 'The diagram above shows the speed-time graph of the motion of a motorcycle. State the duration of time, in s, the motorcycle moves at a uniform speed.',
      sk: '15 <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Hitung kadar perubahan laju, dalam m s⁻², bagi 30 saat yang pertama.', qe: 'Calculate the rate of change of speed, in m s⁻², for the first 30 seconds.',
      sk: 'FR(16 − 40|30 − 0) <b>K1</b><br>−0.8 <b>N1</b>' },
    { l: '(c)', m: 2, aras: 'S', kon: 'Memahami', q: 'Huraikan gerakan motosikal itu bagi 30 saat yang pertama.', qe: 'Describe the motion of the motorcycle for the first 30 seconds.',
      sk: 'Motosikal itu mengalami nyahpecutan 0.8 m s⁻² <b>P1</b><br>selama 30 saat (atau bergerak sejauh 840 m) <b>P1</b>' }] },
  { id: 'T4B7-02', bhg: 'X', bab: 7, fig: 'T4B7_02', parts: [
    { l: '(a)', m: 2, aras: 'T', kon: 'Menganalisis', q: 'Rajah di atas menunjukkan graf jarak-masa bagi perjalanan Encik Rashid sejauh 72 km dalam masa 3<i>t</i> minit. Diberi kadar perubahan jarak terhadap masa sebelum dan selepas tempoh rehat adalah sama. Hitung nilai <i>t</i>.', qe: 'The diagram above shows the distance-time graph of Encik Rashid\'s 72 km journey in 3<i>t</i> minutes. Given that the rate of change of distance with respect to time before and after the rest period is the same. Calculate the value of <i>t</i>.',
      sk: 'FR(30|<i>t</i>) = FR(72 − 30|3<i>t</i> − (<i>t</i> + 12)) atau setara <b>K1</b><br><i>t</i> = 20 <b>N1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Hitung laju purata, dalam km j⁻¹, keseluruhan perjalanan Encik Rashid.', qe: 'Calculate the average speed, in km h⁻¹, of Encik Rashid\'s whole journey.',
      sk: 'FR(72|1) atau FR(72|(3 × 20) ÷ 60) <b>K1</b><br>72 km j⁻¹ <b>N1</b>' }] },
  { id: 'T4B7-03', bhg: 'X', bab: 7, fig: 'T4B7_03', parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Rajah di atas menunjukkan graf jarak-masa bagi perjalanan Hafiz dengan basikal dari sebuah taman rekreasi ke rumahnya. Hitung laju purata, dalam m/minit, perjalanan Hafiz bagi 60 minit yang pertama.', qe: 'The diagram above shows the distance-time graph of Hafiz\'s journey by bicycle from a recreational park to his house. Calculate the average speed, in m/minute, of Hafiz\'s journey for the first 60 minutes.',
      sk: 'FR(4800|60) <b>K1</b><br>80 m/minit <b>N1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Diberi laju purata bagi keseluruhan perjalanan ialah 50 m/minit, cari nilai <i>y</i>.', qe: 'Given that the average speed for the whole journey is 50 m/minute, find the value of <i>y</i>.',
      sk: '50 = FR(<i>y</i>|140) <b>K1</b><br><i>y</i> = 7000 <b>N1</b>' }] },
  { id: 'T4B7-04', bhg: 'X', bab: 7, fig: 'T4B7_04', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Rajah di atas menunjukkan graf laju-masa bagi suatu zarah dalam masa 20 saat. Nyatakan tempoh masa, dalam saat, zarah itu bergerak dengan laju seragam.', qe: 'The diagram above shows the speed-time graph of a particle in 20 seconds. State the duration, in seconds, the particle moves at a uniform speed.',
      sk: '9 <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Hitung kadar perubahan laju, dalam m s⁻², zarah itu bagi tempoh 5 saat terakhir.', qe: 'Calculate the rate of change of speed, in m s⁻², of the particle for the last 5 seconds.',
      sk: 'FR(0 − 24|20 − 15) <b>K1</b><br>−4.8 <b>N1</b>' },
    { l: '(c)', m: 2, aras: 'T', kon: 'Mengaplikasi', q: 'Hitung nilai <i>p</i> jika jumlah jarak yang dilalui oleh zarah itu dalam tempoh 6 saat pertama ialah 96 m.', qe: 'Calculate the value of <i>p</i> if the total distance travelled by the particle in the first 6 seconds is 96 m.',
      sk: 'FR(1|2) × (<i>p</i> + 24) × 6 = 96 <b>K1</b><br><i>p</i> = 8 <b>N1</b>' }] },
  { id: 'T4B7-05', bhg: 'X', bab: 7, fig: 'T4B7_05', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Rajah di atas menunjukkan graf jarak-masa bagi gerakan suatu zarah dalam tempoh <i>x</i> saat. Nyatakan tempoh masa, dalam saat, zarah itu berhenti.', qe: 'The diagram above shows the distance-time graph of the motion of a particle in <i>x</i> seconds. State the duration, in seconds, when the particle stops.',
      sk: '7 <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Hitung laju zarah itu, dalam m s⁻¹, bagi 5 saat pertama.', qe: 'Calculate the speed of the particle, in m s⁻¹, for the first 5 seconds.',
      sk: 'FR(30 − 0|5 − 0) <b>K1</b><br>6 m s⁻¹ <b>N1</b>' },
    { l: '(c)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Hitung nilai <i>x</i> jika laju purata zarah itu dalam <i>x</i> saat ialah 6 m s⁻¹.', qe: 'Calculate the value of <i>x</i> if the average speed of the particle in <i>x</i> seconds is 6 m s⁻¹.',
      sk: 'FR(120|<i>x</i>) = 6 <b>K1</b><br><i>x</i> = 20 <b>N1</b>' }] },
  { id: 'T4B7-06', bhg: 'X', bab: 7, fig: 'T4B7_06', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Rajah di atas ialah graf jarak-masa bagi dua peserta acara 100 m. Graf OE mewakili larian Haikal dan graf OABC mewakili larian Irfan. AB ialah masa Irfan terhenti kerana tersadung. Hitung kerugian masa, dalam saat, yang dialami oleh Irfan.', qe: 'The diagram above is the distance-time graph of two participants in a 100 m event. Graph OE represents Haikal\'s run and graph OABC represents Irfan\'s run. AB is the time Irfan stopped because he tripped. Calculate the time lost, in seconds, by Irfan.',
      sk: '3 <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'T', kon: 'Menilai', q: 'Adakah Irfan berpeluang menjadi johan jika dia tidak tersadung dan mengekalkan lajunya sepanjang larian? Berikan justifikasi anda.', qe: 'Would Irfan have a chance to be the champion if he did not trip and maintained his speed throughout the run? Give your justification.',
      sk: 'Laju Irfan = FR(50|6) m s⁻¹ <b>K1</b><br>Masa = 100 ÷ FR(50|6) = 12 s <b>N1</b><br>Ya, kerana 12 s kurang daripada 13 s (masa Haikal) <b>N1</b>' }] },
  { id: 'T4B7-07', bhg: 'X', bab: 7, fig: 'T4B7_07', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Rajah di atas menunjukkan graf jarak-masa bagi perjalanan Encik Farhan menghantar barang kepada pelanggan dalam tempoh <i>t</i> minit. Nyatakan tempoh masa, dalam minit, Encik Farhan berhenti seketika.', qe: 'The diagram above shows the distance-time graph of Encik Farhan\'s trip to deliver goods to customers within <i>t</i> minutes. State the length of time, in minutes, Encik Farhan stopped for a moment.',
      sk: '15 <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Hitung nilai <i>t</i>, dalam minit, jika laju purata keseluruhan perjalanan Encik Farhan ialah 72 km j⁻¹.', qe: 'Calculate the value of <i>t</i>, in minutes, if the average speed of Encik Farhan\'s whole journey is 72 km h⁻¹.',
      sk: 'FR(60|<i>t</i> ÷ 60) = 72 atau FR(60|72) jam <b>K1</b><br>FR(5|6) × 60 <b>K1</b><br><i>t</i> = 50 <b>N1</b>' }] },
  { id: 'T4B7-08', bhg: 'X', bab: 7, fig: 'T4B7_08', parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Rajah di atas menunjukkan graf laju-masa bagi perjalanan motosikal Siti ke hospital. Nyatakan tempoh masa, dalam minit, motosikal itu bergerak dengan laju seragam.', qe: 'The diagram above shows the speed-time graph of Siti\'s motorcycle journey to the hospital. State the duration, in minutes, the motorcycle moves with uniform speed.',
      sk: '36 <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'T', kon: 'Mengaplikasi', q: 'Cari jumlah jarak, dalam km, keseluruhan perjalanan tersebut.', qe: 'Find the total distance, in km, of the whole journey.',
      sk: 'Tukar minit kepada jam: FR(12|60), FR(36|60), FR(8|60) <b>K1</b><br>FR(1|2)(0.2)(36) + (0.6)(36) + FR(1|2)(FR(8|60))(36) <b>K1</b><br>27.6 km <b>N1</b>' }] },
  { id: 'T4B7-09', bhg: 'X', bab: 7, parts: [
    { l: '', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Pada pukul 7.20 pagi, Azlan mula menunggang basikal dari rumahnya ke perpustakaan sejauh 7.5 km, kemudian terus ke kompleks sukan yang terletak 10.5 km dari perpustakaan. Dia tiba di kompleks sukan pada pukul 8.35 pagi. Hitung purata laju keseluruhan perjalanannya, dalam km j⁻¹.', qe: 'At 7.20 a.m., Azlan started cycling from his house to a library 7.5 km away, then continued to a sports complex located 10.5 km from the library. He arrived at the sports complex at 8.35 a.m. Calculate the average speed of his whole journey, in km h⁻¹.',
      sk: 'FR(7.5 + 10.5|1.25) <b>K1</b><br>14.4 km j⁻¹ <b>N1</b>' }] }
);

/* ================= BAB 8 · SUKATAN SERAKAN DATA TAK TERKUMPUL ================= */
Object.assign(BS_FIG, {
  T4B8_05: (() => {
    const X = v => 20 + (v - 10) * 4.6, y = 40;
    let h = `<svg viewBox="0 0 270 108" width="260" role="img" aria-label="Plot kotak umur pelanggan: minimum 18, kuartil pertama 28, median 36, kuartil ketiga 46, maksimum 58"><g stroke="currentColor" stroke-width="1.8" fill="none">`;
    h += `<line x1="${X(18)}" y1="${y}" x2="${X(28)}" y2="${y}"/><line x1="${X(46)}" y1="${y}" x2="${X(58)}" y2="${y}"/><rect x="${X(28)}" y="${y - 14}" width="${X(46) - X(28)}" height="28"/><line x1="${X(36)}" y1="${y - 14}" x2="${X(36)}" y2="${y + 14}"/>`;
    h += `<line x1="${X(18)}" y1="${y - 8}" x2="${X(18)}" y2="${y + 8}"/><line x1="${X(58)}" y1="${y - 8}" x2="${X(58)}" y2="${y + 8}"/><line x1="${X(10)}" y1="70" x2="${X(62)}" y2="70"/></g><g ${BS_T4T} font-size="11">`;
    for (let v = 10; v <= 60; v += 10) h += `<line x1="${X(v)}" y1="66" x2="${X(v)}" y2="74" stroke="currentColor"/><text x="${X(v)}" y="87" text-anchor="middle">${v}</text>`;
    return h + `<text x="${X(35)}" y="104" text-anchor="middle">Umur (tahun)</text></g></svg>`;
  })(),
  T4B8_08: `<svg viewBox="0 0 280 120" width="270" role="img" aria-label="Plot batang-dan-daun berganda. Kumpulan Biru: 10, 11, 13, 15, 18, 22, 24, 26, 30, 31. Kumpulan Merah: 13, 15, 17, 20, 20, 21, 22, 22, 25, 25">
    <g stroke="currentColor" stroke-width="1.5"><line x1="125" y1="22" x2="125" y2="100"/><line x1="145" y1="22" x2="145" y2="100"/><line x1="20" y1="24" x2="260" y2="24"/></g>
    <g ${BS_T4T}><text x="70" y="17" text-anchor="middle" font-weight="700">Kumpulan Biru</text><text x="200" y="17" text-anchor="middle" font-weight="700">Kumpulan Merah</text>
    <text x="118" y="44" text-anchor="end" xml:space="preserve">8  5  3  1  0</text><text x="135" y="44" text-anchor="middle">1</text><text x="152" y="44" xml:space="preserve">3  5  7</text>
    <text x="118" y="66" text-anchor="end" xml:space="preserve">6  4  2</text><text x="135" y="66" text-anchor="middle">2</text><text x="152" y="66" xml:space="preserve">0  0  1  2  2  5  5</text>
    <text x="118" y="88" text-anchor="end" xml:space="preserve">1  0</text><text x="135" y="88" text-anchor="middle">3</text>
    <text x="140" y="114" text-anchor="middle" font-size="10">Kekunci: 1 | 1 | 3 bermaksud 11 jaringan (Biru) dan 13 jaringan (Merah)</text></g></svg>`
});

BS_T4.push(
  { id: 'T4B8-01', bhg: 'X', bab: 8, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Min bagi suatu set nombor <i>n</i> − 1, <i>n</i>, 2<i>n</i> dan <i>n</i> + 5 ialah 16. Hitung nilai <i>n</i>.', qe: 'The mean of a set of numbers <i>n</i> − 1, <i>n</i>, 2<i>n</i> and <i>n</i> + 5 is 16. Calculate the value of <i>n</i>.',
      sk: 'FR(5<i>n</i> + 4|4) = 16 <b>K1</b><br><i>n</i> = 12 <b>N1</b>' },
    { l: '(b)', m: 4, aras: 'T', kon: 'Menilai', q: 'Jarak lompatan, dalam m, bagi dua orang peserta acara lompat jauh dalam lima percubaan adalah seperti berikut.<br>Haziq: 4.2, 4.5, 4.0, 4.8, 4.5<br>Amir: 4.4, 4.3, 4.6, 4.4, 4.3<br>Kedua-dua peserta mempunyai min 4.4 m. Hitung sisihan piawai bagi setiap peserta. Seterusnya, tentukan peserta yang lebih konsisten. Beri justifikasi.', qe: 'The jumping distances, in m, of two long jump participants in five attempts are as follows.<br>Haziq: 4.2, 4.5, 4.0, 4.8, 4.5<br>Amir: 4.4, 4.3, 4.6, 4.4, 4.3<br>Both participants have a mean of 4.4 m. Calculate the standard deviation for each participant. Hence, determine which participant is more consistent. Give justification.',
      sk: 'RT(FR(97.18|5) − 4.4²) atau RT(FR(96.86|5) − 4.4²) <b>K1</b><br>Haziq: 0.276 <b>N1</b><br>Amir: 0.110 <b>N1</b><br>Amir lebih konsisten kerana sisihan piawainya lebih kecil <b>N1</b>' }] },
  { id: 'T4B8-02', bhg: 'X', bab: 8, parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Saiz kasut bagi 16 orang murid kelas 4 Bestari adalah seperti berikut.<br>8.5, 7.0, 6.5, 10.0, 7.5, 7.5, 6.0, 9.0, 8.0, 8.5, 10.5, 7.0, 9.5, 6.5, 8.0, 7.5<br>Nyatakan julat saiz kasut murid-murid itu.', qe: 'The shoe sizes of 16 students in class 4 Bestari are as follows.<br>8.5, 7.0, 6.5, 10.0, 7.5, 7.5, 6.0, 9.0, 8.0, 8.5, 10.5, 7.0, 9.5, 6.5, 8.0, 7.5<br>State the range of the shoe sizes of the students.',
      sk: '4.5 <b>P1</b>' },
    { l: '(b)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Hitung julat antara kuartil bagi data itu.', qe: 'Calculate the interquartile range of the data.',
      sk: 'Data disusun menaik <b>K1</b><br><i>Q</i>₁ = 7.0 dan <i>Q</i>₃ = 8.75 <b>K1</b><br>1.75 <b>N1</b>' }] },
  { id: 'T4B8-03', bhg: 'X', bab: 8, parts: [
    { l: '(a)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Masa, dalam saat, yang diambil oleh 15 orang murid untuk menyelesaikan satu cabaran kawad kaki adalah seperti berikut.<br>14, 26, 41, 35, 52, 26, 14, 18, 48, 30, 30, 40, 28, 46, 33<br>Bina satu plot kotak bagi data tersebut.', qe: 'The time, in seconds, taken by 15 students to complete a marching challenge is as follows.<br>14, 26, 41, 35, 52, 26, 14, 18, 48, 30, 30, 40, 28, 46, 33<br>Construct a box plot for the data.', ruang: 45,
      sk: 'Nilai minimum 14, <i>Q</i>₁ = 26, median 30, <i>Q</i>₃ = 41, nilai maksimum 52 <b>K2</b><br>Plot kotak dilukis betul <b>N1</b>' },
    { l: '(b)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Daripada plot kotak di (a), hitung julat dan julat antara kuartil bagi data tersebut.', qe: 'From the box plot in (a), calculate the range and interquartile range of the data.',
      sk: 'Julat = 52 − 14 = 38 <b>N1</b><br>Julat antara kuartil = 41 − 26 = 15 <b>N1</b>' }] },
  { id: 'T4B8-04', bhg: 'X', bab: 8, fig: 'T4B8_05', parts: [
    { l: '', m: 3, aras: 'R', kon: 'Memahami', q: 'Rajah di atas menunjukkan plot kotak bagi taburan umur pelanggan sebuah kedai kek dalam talian. Nyatakan nilai bagi<br>(i) julat,<br>(ii) julat antara kuartil.', qe: 'The diagram above shows a box plot of the age distribution of customers of an online cake shop. State the value of<br>(i) the range,<br>(ii) the interquartile range.',
      sk: '(i) 58 − 18 = 40 <b>P1</b><br>(ii) 46 − 28 <b>K1</b><br>18 <b>N1</b>' }] },
  { id: 'T4B8-05', bhg: 'X', bab: 8, parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Bilangan pek kuih karipap yang ditempah oleh 10 orang pelanggan Puan Rohana adalah seperti berikut.<br>12, 18, 16, 20, 15, 21, 19, 22, 17, 10<br>Diberi bahawa min bagi tempahan tersebut ialah 17, hitung sisihan piawai bagi data itu.', qe: 'The numbers of packs of curry puffs ordered by 10 of Puan Rohana\'s customers are as follows.<br>12, 18, 16, 20, 15, 21, 19, 22, 17, 10<br>Given that the mean of the orders is 17, calculate the standard deviation of the data.',
      sk: 'RT(FR(3024|10) − 17²) <b>K1</b><br>3.661 <b>N1</b>' },
    { l: '(b)', m: 2, aras: 'T', kon: 'Menilai', q: 'Tempahan kuih donat oleh pelanggan yang sama mempunyai min 17 dan sisihan piawai 4.25. Tempahan kuih manakah yang lebih konsisten? Beri sebab.', qe: 'The orders of doughnuts by the same customers have a mean of 17 and a standard deviation of 4.25. Which order is more consistent? Give a reason.',
      sk: 'Tempahan karipap <b>P1</b><br>kerana sisihan piawainya lebih kecil (3.661 &lt; 4.25) <b>P1</b>' }] },
  { id: 'T4B8-06', bhg: 'X', bab: 8, parts: [
    { l: '', m: 5, aras: 'T', kon: 'Menilai', q: 'Encik Halim dan anaknya Ariff mencuba permainan memanah. Setiap orang diberi lima cubaan. Mata yang diperoleh dicatat seperti berikut.<br>Encik Halim: 2, 3, 1, 0, 4<br>Ariff: 2, 3, 2, 2, 1<br>Berdasarkan data itu, siapakah yang lebih konsisten? Justifikasikan jawapan anda.', qe: 'Encik Halim and his son Ariff tried an archery game. Each person was given five tries. The points obtained are recorded as follows.<br>Encik Halim: 2, 3, 1, 0, 4<br>Ariff: 2, 3, 2, 2, 1<br>Based on the data, who is more consistent? Justify your answer.',
      sk: 'Min = 2 bagi kedua-dua <b>K1</b><br>RT(FR(30|5) − 2²) atau RT(FR(22|5) − 2²) <b>K1</b><br>Encik Halim: 1.414 <b>N1</b><br>Ariff: 0.632 <b>N1</b><br>Ariff lebih konsisten kerana sisihan piawainya lebih kecil <b>N1</b>' }] },
  { id: 'T4B8-07', bhg: 'X', bab: 8, fig: 'T4B8_08', parts: [
    { l: '', m: 4, aras: 'T', kon: 'Menilai', q: 'Plot batang-dan-daun di atas menunjukkan bilangan jaringan dalam latihan sepakan penalti oleh dua kumpulan pemain dalam tempoh seminggu. Diberi bahawa min jaringan bagi kedua-dua kumpulan ialah 20 jaringan. Dengan menggunakan julat, tentukan kumpulan yang lebih baik prestasinya. Berikan justifikasi anda.', qe: 'The stem-and-leaf plot above shows the number of goals in penalty kick training by two groups of players in a week. Given that the mean number of goals for both groups is 20. Using the range, determine which group performed better. Give your justification.',
      sk: 'Julat Biru = 31 − 10 = 21 <b>K1</b><br>Julat Merah = 25 − 13 = 12 <b>K1</b><br>Kumpulan Merah <b>N1</b><br>kerana min sama tetapi julatnya lebih kecil, jadi prestasinya lebih konsisten <b>N1</b>' }] }
);

/* ================= BAB 9 · KEBARANGKALIAN PERISTIWA BERGABUNG ================= */
BS_T4.push(
  { id: 'T4B9-01', bhg: 'X', bab: 9, parts: [
    { l: '', m: 4, aras: 'R', kon: 'Mengaplikasi', q: 'Sebuah pasar raya mengadakan cabutan bertuah. Kotak X mengandungi tiga sampul {baucar RM30, diskaun 15%, beli 1 percuma 1} dan kotak Y mengandungi tiga sampul {baucar RM50, baucar RM10, diskaun 25%}. Nadia memilih sekeping sampul secara rawak dari setiap kotak. Cari kebarangkalian<br>(i) kedua-dua sampul ialah baucar,<br>(ii) kedua-dua sampul bukan baucar.', qe: 'A supermarket holds a lucky draw. Box X contains three envelopes {RM30 voucher, 15% discount, buy 1 free 1} and box Y contains three envelopes {RM50 voucher, RM10 voucher, 25% discount}. Nadia picks an envelope at random from each box. Find the probability that<br>(i) both envelopes are vouchers,<br>(ii) both envelopes are not vouchers.',
      sk: '(i) FR(1|3) × FR(2|3) <b>K1</b><br>FR(2|9) <b>N1</b><br>(ii) FR(2|3) × FR(1|3) <b>K1</b><br>FR(2|9) <b>N1</b>' }] },
  { id: 'T4B9-02', bhg: 'X', bab: 9, parts: [
    { l: '', m: 4, aras: 'R', kon: 'Mengaplikasi', q: 'Kebarangkalian Mei Ling dan Kavitha memakai baju berwarna biru ke majlis hari jadi rakan mereka masing-masing ialah FR(3|5) dan FR(1|4). Hitung kebarangkalian<br>(i) kedua-dua mereka memakai baju berwarna biru,<br>(ii) kedua-dua mereka tidak memakai baju berwarna biru.', qe: 'The probabilities that Mei Ling and Kavitha wear blue shirts to their friend\'s birthday party are FR(3|5) and FR(1|4) respectively. Calculate the probability that<br>(i) both of them wear blue shirts,<br>(ii) neither of them wears a blue shirt.',
      sk: '(i) FR(3|5) × FR(1|4) <b>K1</b><br>FR(3|20) <b>N1</b><br>(ii) FR(2|5) × FR(3|4) <b>K1</b><br>FR(3|10) <b>N1</b>' }] },
  { id: 'T4B9-03', bhg: 'X', bab: 9, parts: [
    { l: '', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Kebarangkalian Farah dapat menjawab soalan matriks dan soalan ubahan dengan betul ialah FR(2|3) dan FR(3|4) masing-masing. Kebarangkalian Lina dapat menjawab soalan matriks dan soalan ubahan dengan betul ialah FR(5|8) dan FR(2|5) masing-masing. Hitung kebarangkalian bahawa<br>(i) Farah dan Lina dapat menjawab soalan ubahan,<br>(ii) Lina dapat menjawab hanya satu daripada dua soalan itu.', qe: 'The probabilities that Farah can answer a matrices question and a variations question correctly are FR(2|3) and FR(3|4) respectively. The probabilities that Lina can answer a matrices question and a variations question correctly are FR(5|8) and FR(2|5) respectively. Calculate the probability that<br>(i) Farah and Lina can answer the variations question,<br>(ii) Lina can answer only one of the two questions.',
      sk: '(i) FR(3|4) × FR(2|5) = FR(3|10) <b>N1</b><br>(ii) (FR(5|8) × FR(3|5)) + (FR(3|8) × FR(2|5)) <b>K2</b><br>FR(21|40) <b>N1</b>' }] },
  { id: 'T4B9-04', bhg: 'X', bab: 9, parts: [
    { l: '', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Kebarangkalian sebatang pokok durian berbuah ialah 0.35 dan kebarangkalian sebatang pokok rambutan berbuah ialah 0.6. Selepas 7 tahun, terdapat 40 batang pokok durian dan 25 batang pokok rambutan yang membesar dengan subur. Hitung bilangan pokok yang dijangka berbuah.', qe: 'The probability that a durian tree bears fruit is 0.35 and the probability that a rambutan tree bears fruit is 0.6. After 7 years, there are 40 durian trees and 25 rambutan trees that grow well. Calculate the number of trees expected to bear fruit.',
      sk: '(0.35 × 40) + (0.6 × 25) <b>K1</b><br>29 <b>N1</b>' }] },
  { id: 'T4B9-05', bhg: 'X', bab: 9, parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Tujuh keping kad berhuruf S, E, K, O, L, A, H dimasukkan ke dalam sebuah kotak. Dua keping kad dikeluarkan secara rawak, satu demi satu, tanpa pengembalian. Lukis gambar rajah pokok untuk menunjukkan semua kesudahan yang mungkin, dengan V mewakili huruf vokal dan K mewakili huruf konsonan.', qe: 'Seven cards with the letters S, E, K, O, L, A, H are put into a box. Two cards are taken out at random, one after another, without replacement. Draw a tree diagram to show all the possible outcomes, with V representing a vowel and K representing a consonant.', ruang: 55,
      sk: 'Cabang pertama: P(V) = FR(3|7), P(K) = FR(4|7) <b>P1</b><br>Cabang kedua: selepas V: FR(2|6), FR(4|6); selepas K: FR(3|6), FR(3|6) <b>P1</b>' },
    { l: '(b)', m: 1, aras: 'R', kon: 'Memahami', q: 'Tentukan sama ada pemilihan kad kedua ialah peristiwa bersandar atau peristiwa tak bersandar.', qe: 'Determine whether the selection of the second card is a dependent or an independent event.',
      sk: 'Peristiwa bersandar <b>P1</b>' },
    { l: '(c)', m: 2, aras: 'T', kon: 'Mengaplikasi', q: 'Hitung kebarangkalian bahawa sekurang-kurangnya satu huruf vokal dipilih.', qe: 'Calculate the probability that at least one vowel is chosen.',
      sk: '1 − (FR(4|7) × FR(3|6)) <b>K1</b><br>FR(5|7) <b>N1</b>' }] },
  { id: 'T4B9-06', bhg: 'X', bab: 9, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Kelab Rekreasi SMK Bukit Jati akan mengadakan rombongan ke Pulau Pinang. Kebarangkalian Aiman dan Bella menyertai rombongan tersebut masing-masing ialah FR(3|5) dan FR(7|12). Lukis gambar rajah pokok untuk mewakili semua kesudahan yang mungkin.', qe: 'The Recreation Club of SMK Bukit Jati will hold a trip to Penang. The probabilities that Aiman and Bella join the trip are FR(3|5) and FR(7|12) respectively. Draw a tree diagram to represent all possible outcomes.', ruang: 55,
      sk: 'Aiman: FR(3|5), FR(2|5); Bella: FR(7|12), FR(5|12) <b>P1</b><br>Empat kesudahan (A, B), (A, B′), (A′, B), (A′, B′) <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Seterusnya, hitung kebarangkalian bahawa hanya seorang daripada mereka menyertai rombongan tersebut.', qe: 'Hence, calculate the probability that only one of them joins the trip.',
      sk: '(FR(3|5) × FR(5|12)) + (FR(2|5) × FR(7|12)) <b>K1</b><br>FR(29|60) <b>N1</b>' }] },
  { id: 'T4B9-07', bhg: 'X', bab: 9, parts: [
    { l: '', m: 5, aras: 'S', kon: 'Mengaplikasi', q: 'Tingkatan yang berjaya membuat kutipan melebihi sasaran dalam karnival sekolah akan diberi hadiah. Diberi kebarangkalian Tingkatan 4 dan Tingkatan 5 dipilih masing-masing ialah FR(1|8) dan FR(2|3). Hitung kebarangkalian<br>(i) Tingkatan 4 atau Tingkatan 5 dipilih,<br>(ii) Tingkatan 5 sahaja dipilih.', qe: 'The form that successfully collects more than the target in the school carnival will be given a prize. The probabilities that Form 4 and Form 5 are selected are FR(1|8) and FR(2|3) respectively. Calculate the probability that<br>(i) Form 4 or Form 5 is selected,<br>(ii) only Form 5 is selected.',
      sk: '(i) 1 − (FR(7|8) × FR(1|3)) atau setara <b>K2</b><br>FR(17|24) <b>N1</b><br>(ii) FR(7|8) × FR(2|3) <b>K1</b><br>FR(7|12) <b>N1</b>' }] },
  { id: 'T4B9-08', bhg: 'X', bab: 9, parts: [
    { l: '', m: 4, aras: 'T', kon: 'Menganalisis', q: 'Kotak A mengandungi dua keping kad {4, R}. Kotak P mengandungi empat keping kad {2, 7, G, M} dan kotak Q mengandungi lima keping kad {3, 8, S, T, U}. Sekeping kad dipilih secara rawak daripada kotak A. Jika kad nombor 4 dipilih, sekeping kad lain dipilih secara rawak daripada kotak P. Jika kad huruf R dipilih, sekeping kad lain dipilih secara rawak daripada kotak Q. Cari kebarangkalian bahawa<br>(i) kedua-dua kad berlabel huruf,<br>(ii) sekeping kad berlabel nombor dan sekeping lagi berlabel huruf.', qe: 'Box A contains two cards {4, R}. Box P contains four cards {2, 7, G, M} and box Q contains five cards {3, 8, S, T, U}. A card is picked at random from box A. If the number card 4 is chosen, another card is picked at random from box P. If the letter card R is chosen, another card is picked at random from box Q. Find the probability that<br>(i) both cards are labelled with letters,<br>(ii) one card is labelled with a number and the other with a letter.',
      sk: '(i) FR(1|2) × FR(3|5) <b>K1</b><br>FR(3|10) <b>N1</b><br>(ii) (FR(1|2) × FR(2|4)) + (FR(1|2) × FR(2|5)) <b>K1</b><br>FR(9|20) <b>N1</b>' }] },
  { id: 'T4B9-09', bhg: 'X', bab: 9, parts: [
    { l: '', m: 4, aras: 'T', kon: 'Menganalisis', q: 'A dan B ialah dua peristiwa dengan keadaan P(A) = FR(5|8), P(B′) = FR(2|3) dan P(A ∩ B′) = FR(1|2).<br>(i) Tentukan P(A ∩ B).<br>(ii) Seterusnya, nyatakan sama ada A dan B adalah peristiwa saling eksklusif atau peristiwa tidak saling eksklusif. Beri justifikasi anda.', qe: 'A and B are two events such that P(A) = FR(5|8), P(B′) = FR(2|3) and P(A ∩ B′) = FR(1|2).<br>(i) Determine P(A ∩ B).<br>(ii) Hence, state whether A and B are mutually exclusive or non-mutually exclusive events. Give your justification.',
      sk: '(i) FR(5|8) − FR(1|2) <b>K1</b><br>FR(1|8) <b>N1</b><br>(ii) Tidak saling eksklusif <b>P1</b><br>kerana P(A ∩ B) ≠ 0 <b>P1</b>' }] },
  { id: 'T4B9-10', bhg: 'X', bab: 9, parts: [
    { l: '', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Terdapat empat buah buku sejarah dan tiga buah buku sains di atas meja. Dua buah buku dipilih secara rawak, satu demi satu, tanpa pemulangan. Cari kebarangkalian<br>(i) dua buah buku sejarah dipilih,<br>(ii) sebuah buku bagi setiap mata pelajaran dipilih.', qe: 'There are four history books and three science books on the table. Two books are chosen at random, one by one, without replacement. Find the probability that<br>(i) two history books are chosen,<br>(ii) one book of each subject is chosen.',
      sk: '(i) FR(4|7) × FR(3|6) <b>K1</b><br>FR(2|7) <b>N1</b><br>(ii) (FR(4|7) × FR(3|6)) + (FR(3|7) × FR(4|6)) <b>K1</b><br>FR(4|7) <b>N1</b>' }] },
  { id: 'T4B9-11', bhg: 'X', bab: 9, parts: [
    { l: '', m: 4, aras: 'T', kon: 'Menilai', q: 'Encik Rahman membuka dua gerai, A dan B, di sebuah pesta makanan. Kebarangkalian set nasi ayam dan set mi kari dijual di gerai A masing-masing ialah FR(2|5) dan FR(5|9), manakala di gerai B masing-masing ialah FR(3|4) dan FR(6|11).<br>(i) Hitung kebarangkalian set nasi ayam dan set mi kari dijual di gerai A.<br>(ii) Encik Rahman ingin memberi bonus kepada pekerja gerai yang mempunyai kebarangkalian tertinggi menjual kedua-dua set. Tentukan gerai yang layak menerima bonus.', qe: 'Encik Rahman opened two stalls, A and B, at a food festival. The probabilities that a chicken rice set and a curry noodle set are sold at stall A are FR(2|5) and FR(5|9) respectively, while at stall B they are FR(3|4) and FR(6|11) respectively.<br>(i) Calculate the probability that the chicken rice set and the curry noodle set are sold at stall A.<br>(ii) Encik Rahman wants to give a bonus to the workers of the stall with the highest probability of selling both sets. Determine which stall is eligible for the bonus.',
      sk: '(i) FR(2|5) × FR(5|9) <b>K1</b><br>FR(2|9) <b>N1</b><br>(ii) Gerai B: FR(3|4) × FR(6|11) = FR(9|22) <b>K1</b><br>Gerai B layak kerana FR(9|22) &gt; FR(2|9) <b>N1</b>' }] },
  { id: 'T4B9-12', bhg: 'Y', bab: 9, parts: [
    { l: '(a)', m: 3, aras: 'R', kon: 'Mengaplikasi', q: 'Syafiq pergi ke tempat kerja sama ada menaiki tren atau bas. Kebarangkalian dia menaiki tren ialah FR(3|5). Jika dia menaiki tren, kebarangkalian dia lewat ialah FR(1|8). Jika dia menaiki bas, kebarangkalian dia lewat ialah FR(2|3). Lukis gambar rajah pokok bagi situasi ini.', qe: 'Syafiq goes to work either by train or by bus. The probability that he takes the train is FR(3|5). If he takes the train, the probability that he is late is FR(1|8). If he takes the bus, the probability that he is late is FR(2|3). Draw a tree diagram for this situation.', ruang: 55,
      sk: 'Tren FR(3|5), bas FR(2|5) <b>P1</b><br>Selepas tren: lewat FR(1|8), tidak lewat FR(7|8) <b>P1</b><br>Selepas bas: lewat FR(2|3), tidak lewat FR(1|3) <b>P1</b>' },
    { l: '(b)', m: 6, aras: 'S', kon: 'Mengaplikasi', q: 'Berdasarkan gambar rajah pokok di (a), cari kebarangkalian bahawa<br>(i) Syafiq menaiki tren dan lewat ke tempat kerja,<br>(ii) Syafiq lewat ke tempat kerja,<br>(iii) Syafiq tidak lewat ke tempat kerja.', qe: 'Based on the tree diagram in (a), find the probability that<br>(i) Syafiq takes the train and is late for work,<br>(ii) Syafiq is late for work,<br>(iii) Syafiq is not late for work.',
      sk: '(i) FR(3|5) × FR(1|8) <b>K1</b><br>FR(3|40) <b>N1</b><br>(ii) FR(3|40) + (FR(2|5) × FR(2|3)) <b>K1</b><br>FR(41|120) <b>N1</b><br>(iii) 1 − FR(41|120) <b>K1</b><br>FR(79|120) <b>N1</b>' }] },
  { id: 'T4B9-13', bhg: 'X', bab: 9, parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Memahami', q: 'Enam keping kad bernombor 2, 3, 4, 6, 7 dan 9 dimasukkan ke dalam sebuah kotak. Sekeping kad dipilih secara rawak. Diberi M = {peristiwa memilih nombor gandaan 3} dan E = {peristiwa memilih nombor genap}. Lukis gambar rajah Venn untuk mewakili hubungan antara set M dan set E. Seterusnya, tentukan sama ada M dan E ialah peristiwa saling eksklusif atau tidak saling eksklusif.', qe: 'Six cards numbered 2, 3, 4, 6, 7 and 9 are put into a box. A card is chosen at random. Given M = {the event of choosing a multiple of 3} and E = {the event of choosing an even number}. Draw a Venn diagram to represent the relationship between sets M and E. Hence, state whether M and E are mutually exclusive or non-mutually exclusive events.', ruang: 45,
      sk: 'Gambar rajah Venn: M ∩ E = {6}, M sahaja {3, 9}, E sahaja {2, 4}, di luar {7} <b>P1</b><br>Tidak saling eksklusif <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Hitung kebarangkalian memilih peristiwa M atau peristiwa E.', qe: 'Calculate the probability of choosing event M or event E.',
      sk: 'FR(3|6) + FR(3|6) − FR(1|6) <b>K1</b><br>FR(5|6) <b>N1</b>' }] }
);

/* ================= BAB 10 · MATEMATIK PENGGUNA: PENGURUSAN KEWANGAN ================= */
BS_T4.push(
  { id: 'T4B10-01', bhg: 'Y', bab: 10, parts: [
    { l: '(a)', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Encik Zulkifli ialah seorang juruterbang dengan pendapatan RM8 000 sebulan. Dia membuat simpanan 10% daripada pendapatannya. Anggaran perbelanjaan bulanannya ialah: ansuran pinjaman perumahan RM1 800, ansuran pinjaman kenderaan RM1 200, bil telefon dan internet RM250, petrol RM300, makanan RM900, melancong RM500, bil elektrik dan air RM350, pemberian kepada ibu bapa RM600.<br>(i) Hitung perbelanjaan tidak tetap Encik Zulkifli.<br>(ii) Hitung dan nyatakan jenis aliran tunai Encik Zulkifli.', qe: 'Encik Zulkifli is a pilot with an income of RM8 000 a month. He saves 10% of his income. His estimated monthly expenses are: housing loan instalment RM1 800, vehicle loan instalment RM1 200, telephone and internet bill RM250, petrol RM300, food RM900, travel RM500, electricity and water bill RM350, allowance for parents RM600.<br>(i) Calculate Encik Zulkifli\'s variable expenses.<br>(ii) Calculate and state the type of Encik Zulkifli\'s cash flow.',
      sk: '(i) 250 + 300 + 900 + 500 + 350 + 600 <b>K1</b><br>RM2 900 <b>N1</b><br>(ii) 8 000 − 800 − 2 900 − 1 800 − 1 200 <b>K1</b><br>RM1 300, aliran tunai positif <b>N1</b>' },
    { l: '(b)', m: 5, aras: 'T', kon: 'Menilai', q: 'Encik Zulkifli ingin membeli sebuah komputer riba berharga RM5 200 menggunakan lebihan aliran tunainya di (a)(ii).<br>(i) Berapa bulankah dia perlu menyimpan untuk membeli komputer riba itu?<br>(ii) Tentukan jenis matlamat kewangan ini. Berikan justifikasi anda.', qe: 'Encik Zulkifli wants to buy a laptop costing RM5 200 using his cash flow surplus in (a)(ii).<br>(i) How many months does he need to save to buy the laptop?<br>(ii) Determine the type of this financial goal. Give your justification.',
      sk: '(i) FR(5 200|1 300) <b>K1</b><br>4 bulan <b>N1</b><br>(ii) Matlamat kewangan jangka pendek <b>P1</b><br>kerana tempoh kurang daripada setahun <b>P1</b><br>dan jumlahnya rendah <b>P1</b>' }] },
  { id: 'T4B10-02', bhg: 'X', bab: 10, parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Pelan kewangan Cikgu Siva bagi sebulan adalah seperti berikut.<br>Pendapatan bersih RM4 800; pendapatan pasif RM600; simpanan tetap bulanan RM540; simpanan dana kecemasan RM160.<br>Perbelanjaan tetap: ansuran rumah RM1 100, ansuran kereta RM650, premium insurans RM300.<br>Perbelanjaan tidak tetap: belanja dapur RM1 300, petrol RM450, bil utiliti RM350, perbelanjaan ibu bapa RM400.<br>Hitung aliran tunai Cikgu Siva.', qe: 'Cikgu Siva\'s monthly financial plan is as follows.<br>Net income RM4 800; passive income RM600; fixed monthly saving RM540; emergency fund saving RM160.<br>Fixed expenses: house instalment RM1 100, car instalment RM650, insurance premium RM300.<br>Variable expenses: kitchen expenses RM1 300, petrol RM450, utility bills RM350, parents\' expenses RM400.<br>Calculate Cikgu Siva\'s cash flow.',
      sk: '(4 800 + 600 − 540 − 160) − 2 050 − 2 500 <b>K1</b><br>RM150 <b>N1</b>' },
    { l: '(b)', m: 2, aras: 'T', kon: 'Menilai', q: 'Cikgu Siva ingin menyertai satu kursus yang memerlukan bayaran ansuran RM300 sebulan selama 3 bulan. Berapakah nilai lebihan atau kurangan aliran tunainya yang terbaharu? Cadangkan satu cara untuk mengekalkan aliran tunai positif.', qe: 'Cikgu Siva wants to join a course that requires an instalment payment of RM300 a month for 3 months. What is the surplus or deficit of his latest cash flow? Suggest one way to maintain a positive cash flow.',
      sk: '150 − 300 = −RM150 (kurangan) <b>N1</b><br>Contoh: kurangkan perbelanjaan tidak tetap seperti belanja dapur (terima jawapan munasabah) <b>P1</b>' }] },
  { id: 'T4B10-03', bhg: 'X', bab: 10, parts: [
    { l: '', m: 5, aras: 'T', kon: 'Menilai', q: 'Puan Aminah membeli sebuah beg tangan berharga 12 000 baht ketika melancong ke Bangkok. Nilai tukaran wang asing ialah RM1.00 = 7.62 baht.<br>(i) Berapakah harga beg tangan itu dalam Ringgit Malaysia?<br>(ii) Beg tangan yang sama dijual di Malaysia dengan harga RM1 950. Berapakah peratus penjimatan yang diperoleh oleh Puan Aminah? Adakah dia seorang yang bijak berbelanja?', qe: 'Puan Aminah bought a handbag priced at 12 000 baht while travelling to Bangkok. The exchange rate is RM1.00 = 7.62 baht.<br>(i) What is the price of the handbag in Ringgit Malaysia?<br>(ii) The same handbag is sold in Malaysia for RM1 950. What is the percentage of savings obtained by Puan Aminah? Is she a smart spender?',
      sk: '(i) FR(12 000|7.62) <b>K1</b><br>RM1 574.80 <b>N1</b><br>(ii) FR(1 950 − 1 574.80|1 574.80) × 100 <b>K1</b><br>23.82% <b>N1</b><br>Ya, kerana dia mendapat harga yang lebih murah (terima jawapan munasabah) <b>P1</b>' }] },
  { id: 'T4B10-04', bhg: 'X', bab: 10, parts: [
    { l: '', m: 4, aras: 'T', kon: 'Mengaplikasi', q: 'Puan Liyana menyimpan RM50 000 dalam akaun simpanan tetap dengan kadar faedah 4% setahun dikompaun setiap 6 bulan. Selepas 3 tahun, dia merancang untuk membeli sebuah rumah berharga RM600 000 dengan membayar wang pendahuluan sebanyak 10%. Hitung jumlah wang yang perlu ditambah oleh Puan Liyana jika dia menggunakan semua wang dalam akaun simpanan tetapnya untuk menjelaskan wang pendahuluan itu.', qe: 'Puan Liyana saves RM50 000 in a fixed deposit account with an interest rate of 4% per annum compounded every 6 months. After 3 years, she plans to buy a house costing RM600 000 by paying a 10% down payment. Calculate the amount of money Puan Liyana needs to add if she uses all the money in her fixed deposit account to pay the down payment.',
      sk: '50 000(1 + FR(0.04|2))<sup>2(3)</sup> <b>K1</b><br>RM56 308.12 <b>N1</b><br>(10% × 600 000) − 56 308.12 <b>K1</b><br>RM3 691.88 <b>N1</b>' }] },
  { id: 'T4B10-05', bhg: 'X', bab: 10, parts: [
    { l: '(a)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Encik Hakim dan isterinya ingin membeli sebuah rumah teres berharga RM480 000 dalam tempoh lima tahun dengan wang pendahuluan sebanyak 10%. Jumlah pendapatan mereka ialah RM7 200 sebulan dan jumlah perbelanjaan tetap dan tidak tetap ialah RM5 400 sebulan. Berapakah simpanan bulanan yang perlu disimpan untuk mencapai matlamat membayar wang pendahuluan itu?', qe: 'Encik Hakim and his wife want to buy a terrace house costing RM480 000 within five years with a 10% down payment. Their total income is RM7 200 a month and their total fixed and variable expenses are RM5 400 a month. How much monthly savings should be saved to achieve the goal of paying the down payment?',
      sk: 'FR(48 000|5 × 12) <b>K1</b><br>RM800 <b>N1</b>' },
    { l: '(b)', m: 2, aras: 'T', kon: 'Menilai', q: 'Dapatkah Encik Hakim dan isterinya mencapai matlamat mereka? Jelaskan.', qe: 'Can Encik Hakim and his wife achieve their goal? Explain.',
      sk: '7 200 − 5 400 = RM1 800 <b>K1</b><br>Ya, kerana lebihan RM1 800 melebihi RM800 yang diperlukan <b>N1</b>' }] },
  { id: 'T4B10-06', bhg: 'X', bab: 10, parts: [
    { l: '', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Encik Daud bekerja sebagai kerani dengan pendapatan aktif RM3 800 sebulan dan pendapatan pasif RM<i>T</i>. Jumlah pendapatan bulanannya ialah RM<i>S</i>. Perbelanjaan tetapnya ialah ansuran rumah RM1 000, ansuran kereta RM600 dan insurans RM500. Perbelanjaan tidak tetapnya ialah makanan RM900, petrol RM350 dan bil telefon RM200. Lebihan pendapatannya ialah RM450. Hitung nilai <i>S</i> dan <i>T</i>.', qe: 'Encik Daud works as a clerk with an active income of RM3 800 a month and a passive income of RM<i>T</i>. His total monthly income is RM<i>S</i>. His fixed expenses are a house instalment of RM1 000, a car instalment of RM600 and insurance of RM500. His variable expenses are food RM900, petrol RM350 and telephone bill RM200. His surplus of income is RM450. Calculate the values of <i>S</i> and <i>T</i>.',
      sk: '2 100 + 1 450 + 450 <b>K1</b><br><i>S</i> = 4 000 <b>N1</b><br><i>T</i> = 200 <b>N1</b>' }] },
  { id: 'T4B10-07', bhg: 'X', bab: 10, parts: [
    { l: '(a)', m: 1, aras: 'R', kon: 'Memahami', q: 'Pelan kewangan bulanan Yusri adalah seperti berikut.<br>Pendapatan: gaji RM<i>S</i>, elaun RM600.<br>Perbelanjaan: simpanan tetap bulanan (10% daripada pendapatan bulanan) RM520, pemberian kepada ibu bapa RM400, pembiayaan rumah RM1 300, ansuran kereta RM680, bil utiliti RM400, barangan dapur RM1 100, insurans keluarga RM300.<br>Senaraikan perbelanjaan tidak tetap bulanan Yusri.', qe: 'Yusri\'s monthly financial plan is as follows.<br>Income: salary RM<i>S</i>, allowance RM600.<br>Expenses: fixed monthly saving (10% of monthly income) RM520, allowance for parents RM400, housing loan RM1 300, car instalment RM680, utility bills RM400, groceries RM1 100, family insurance RM300.<br>List Yusri\'s variable monthly expenses.',
      sk: 'Pemberian kepada ibu bapa, bil utiliti, barangan dapur <b>P1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Tentukan nilai <i>S</i>.', qe: 'Determine the value of <i>S</i>.',
      sk: 'FR(520|0.1) = 5 200 <b>K1</b><br><i>S</i> = 4 600 <b>N1</b>' }] },
  { id: 'T4B10-08', bhg: 'X', bab: 10, parts: [
    { l: '', m: 4, aras: 'T', kon: 'Menilai', q: 'Pelan kewangan seorang pekerja pada suatu bulan adalah seperti berikut.<br>Pendapatan aktif RM3 200; pendapatan pasif RM300; simpanan tetap bulanan RM320; dana kecemasan RM150; baki pendapatan RM<i>Q</i>.<br>Perbelanjaan tetap: ansuran kereta RM450, insurans RM200, pembiayaan perumahan RM700.<br>Perbelanjaan tidak tetap: barangan dapur RM700, minyak kenderaan RM220, utiliti rumah RM400, pemberian kepada ibu bapa RM250, bil telefon RM120.<br>(i) Cari nilai <i>Q</i>.<br>(ii) Hitung aliran tunai pekerja itu. Adakah dia mengurus kewangan dengan cekap?', qe: 'The financial plan of a worker in a month is as follows.<br>Active income RM3 200; passive income RM300; fixed monthly saving RM320; emergency fund RM150; income balance RM<i>Q</i>.<br>Fixed expenses: car instalment RM450, insurance RM200, housing loan RM700.<br>Variable expenses: groceries RM700, vehicle fuel RM220, home utilities RM400, allowance for parents RM250, telephone bill RM120.<br>(i) Find the value of <i>Q</i>.<br>(ii) Calculate the worker\'s cash flow. Does he manage his finances wisely?',
      sk: '(i) <i>Q</i> = 3 200 + 300 − 320 − 150 = 3 030 <b>N1</b><br>(ii) 3 030 − 1 350 − 1 690 <b>K1</b><br>−RM10 (aliran tunai negatif) <b>N1</b><br>Tidak, kerana perbelanjaan melebihi pendapatan <b>P1</b>' }] },
  { id: 'T4B10-09', bhg: 'X', bab: 10, parts: [
    { l: '', m: 4, aras: 'T', kon: 'Menilai', q: 'Encik Amir bekerja sebagai jurutera dengan gaji bersih bulanan RM5 800. Dia juga menerima sewa bulanan rumahnya sebanyak RM600. Perbelanjaan bulanannya ialah: ansuran pinjaman perumahan RM1 300, ansuran kereta RM800, insurans keluarga RM450, barangan dapur RM700, belanja petrol RM400, bil utiliti RM500, pendidikan anak-anak RM600, melancong RM450.<br>Encik Amir ingin membeli sebuah kereta baharu berharga RM60 000. Dia ingin mengumpul 10% daripada harga kereta untuk membayar deposit dalam masa enam bulan. Bolehkah Encik Amir mencapai matlamat kewangannya? Justifikasikan jawapan anda.', qe: 'Encik Amir works as an engineer with a net monthly salary of RM5 800. He also receives RM600 monthly rental for his house. His monthly expenses are: housing loan instalment RM1 300, car instalment RM800, family insurance RM450, groceries RM700, petrol RM400, utility bills RM500, children\'s education RM600, travel RM450.<br>Encik Amir wants to buy a new car costing RM60 000. He plans to save 10% of the car price for the deposit within six months. Will Encik Amir be able to achieve his financial goal? Justify your answer.',
      sk: '5 800 + 600 − 5 200 = RM1 200 <b>K1</b><br>FR(10% × 60 000|6) = RM1 000 sebulan <b>K1</b><br>Lebihan RM1 200 ≥ RM1 000 <b>N1</b><br>Ya, dia boleh mencapai matlamatnya <b>N1</b>' }] }
);

/* ================= KERTAS 1 · SOALAN OBJEKTIF (T4) =================
   Diolah semula berdasarkan gaya Kertas 1 percubaan SPM 2023 (N. Sembilan, SBP, Sarawak). */
const BS_K1 = (id, bab, kon, aras, why, q, qe, pil, jaw, pe) => ({ id, bhg: 'A', bab, kon, aras, why, m: 1, q, qe, pil, jaw, ...(pe ? { pe } : {}) });
BS_T4.push(
  BS_K1('T4K1-01', 1, 'Mengaplikasi', 'S', 'Kembangkan, susun dalam bentuk am, kemudian faktorkan',
    'Diberi (2<i>x</i> + 1)(<i>x</i> − 2) − 4<i>x</i> + 5 = 0, cari nilai-nilai <i>x</i>.', 'Given (2<i>x</i> + 1)(<i>x</i> − 2) − 4<i>x</i> + 5 = 0, find the values of <i>x</i>.',
    ['<i>x</i> = 1, <i>x</i> = FR(3|2)', '<i>x</i> = −FR(1|2), <i>x</i> = 3', '<i>x</i> = −3, <i>x</i> = FR(1|2)', '<i>x</i> = FR(1|2), <i>x</i> = 3'], 'D'),
  BS_K1('T4K1-02', 1, 'Mengaplikasi', 'R', 'Keluarkan faktor sepunya 2, kemudian beza kuasa dua',
    'Faktorkan 18<i>y</i>² − 50 dengan lengkapnya.', 'Factorise 18<i>y</i>² − 50 completely.',
    ['6(3<i>y</i> − 5)(<i>y</i> + 5)', '2(9<i>y</i> − 5)(<i>y</i> + 5)', '2(3<i>y</i> + 5)²', '2(3<i>y</i> − 5)(3<i>y</i> + 5)'], 'D'),
  BS_K1('T4K1-03', 1, 'Menganalisis', 'S', 'Paksi simetri x = −b/2a = 2; y maksimum = 9; punca −1 dan 5',
    'Antara pernyataan berikut, yang manakah benar tentang graf <i>y</i> = −<i>x</i>² + 4<i>x</i> + 5?', 'Which of the following statements is true about the graph of <i>y</i> = −<i>x</i>² + 4<i>x</i> + 5?',
    ['Paksi simetri ialah <i>x</i> = −2', 'Titik maksimum ialah (2, 9)', 'Pintasan-<i>y</i> ialah −5', 'Graf memotong paksi-<i>x</i> pada <i>x</i> = −5 dan <i>x</i> = 1'], 'B',
    ['The axis of symmetry is <i>x</i> = −2', 'The maximum point is (2, 9)', 'The <i>y</i>-intercept is −5', 'The graph cuts the <i>x</i>-axis at <i>x</i> = −5 and <i>x</i> = 1']),
  BS_K1('T4K1-04', 1, 'Mengaplikasi', 'S', '(x + 3)x = 40 → x = 5; perimeter = 2(8 + 5)',
    'Sebuah segi empat tepat mempunyai panjang (<i>x</i> + 3) cm dan lebar <i>x</i> cm. Luasnya ialah 40 cm². Hitung perimeter, dalam cm, segi empat tepat itu.', 'A rectangle has a length of (<i>x</i> + 3) cm and a width of <i>x</i> cm. Its area is 40 cm². Calculate the perimeter, in cm, of the rectangle.',
    ['13', '23', '26', '32'], 'C'),
  BS_K1('T4K1-05', 2, 'Memahami', 'R', 'Nilai digit 3 = 3 × 5³',
    'Nyatakan nilai digit 3 dalam nombor 23412<sub>5</sub> dalam asas sepuluh.', 'State the value of digit 3 in the number 23412<sub>5</sub> in base ten.',
    ['15', '75', '125', '375'], 'D'),
  BS_K1('T4K1-06', 2, 'Menganalisis', 'S', 'Tukar semua ke asas sepuluh: 109, 102, 108, 105',
    'Pilih nilai yang paling besar.', 'Choose the largest value.',
    ['1101101<sub>2</sub>', '402<sub>5</sub>', '154<sub>8</sub>', '105<sub>10</sub>'], 'A'),
  BS_K1('T4K1-07', 2, 'Mengaplikasi', 'S', '140 + 11 = 151 = 411 dalam asas enam',
    '352<sub>6</sub> + 1011<sub>2</sub> =', '352<sub>6</sub> + 1011<sub>2</sub> =',
    ['363<sub>6</sub>', '405<sub>6</sub>', '411<sub>6</sub>', '1363<sub>6</sub>'], 'C'),
  BS_K1('T4K1-08', 3, 'Mengaplikasi', 'S', 'Bentuk hujah: Jika p maka q; bukan q; maka bukan p',
    'Lengkapkan Premis 1 dalam hujah berikut.<br>Premis 1: ................<br>Premis 2: <i>k</i>² ≠ 16<br>Kesimpulan: <i>k</i> ≠ 4', 'Complete Premise 1 in the following argument.<br>Premise 1: ................<br>Premise 2: <i>k</i>² ≠ 16<br>Conclusion: <i>k</i> ≠ 4',
    ['Jika <i>k</i>² ≠ 16, maka <i>k</i> ≠ 4', 'Jika <i>k</i>² = 16, maka <i>k</i> = 4', 'Jika <i>k</i> = 4, maka <i>k</i>² = 16', 'Jika <i>k</i> ≠ 4, maka <i>k</i>² ≠ 16'], 'C',
    ['If <i>k</i>² ≠ 16, then <i>k</i> ≠ 4', 'If <i>k</i>² = 16, then <i>k</i> = 4', 'If <i>k</i> = 4, then <i>k</i>² = 16', 'If <i>k</i> ≠ 4, then <i>k</i>² ≠ 16']),
  BS_K1('T4K1-09', 3, 'Menilai', 'S', '"atau" benar jika sekurang-kurangnya satu pernyataan benar; RT(16) = 4 benar',
    'Antara pernyataan berikut, yang manakah benar?', 'Which of the following statements is true?',
    ['−3 &gt; −2 dan 5 &gt; 4', 'Semua nombor perdana ialah nombor ganjil', 'Jika <i>x</i> = 2, maka <i>x</i>² = 5', 'RT(16) = 4 atau 2³ = 6'], 'D',
    ['−3 &gt; −2 and 5 &gt; 4', 'All prime numbers are odd numbers', 'If <i>x</i> = 2, then <i>x</i>² = 5', 'RT(16) = 4 or 2³ = 6']),
  BS_K1('T4K1-10', 3, 'Memahami', 'R', 'Kontrapositif: Jika bukan q, maka bukan p',
    'Tulis kontrapositif bagi implikasi "Jika <i>m</i> &gt; 5, maka <i>m</i> &gt; 3".', 'Write the contrapositive of the implication "If <i>m</i> &gt; 5, then <i>m</i> &gt; 3".',
    ['Jika <i>m</i> &gt; 3, maka <i>m</i> &gt; 5', 'Jika <i>m</i> ≤ 5, maka <i>m</i> ≤ 3', 'Jika <i>m</i> ≤ 3, maka <i>m</i> ≤ 5', 'Jika <i>m</i> &lt; 3, maka <i>m</i> &lt; 5'], 'C',
    ['If <i>m</i> &gt; 3, then <i>m</i> &gt; 5', 'If <i>m</i> ≤ 5, then <i>m</i> ≤ 3', 'If <i>m</i> ≤ 3, then <i>m</i> ≤ 5', 'If <i>m</i> &lt; 3, then <i>m</i> &lt; 5']),
  BS_K1('T4K1-11', 4, 'Memahami', 'R', 'Set dengan 2 unsur mempunyai 2² = 4 subset, termasuk set kosong dan set itu sendiri',
    'Senaraikan semua subset bagi set Q = {<i>p</i>, <i>q</i>}.', 'List all the subsets of set Q = {<i>p</i>, <i>q</i>}.',
    ['{<i>p</i>}, {<i>q</i>}', '{ }, {<i>p</i>}, {<i>q</i>}', '{<i>p</i>}, {<i>q</i>}, {<i>p</i>, <i>q</i>}', '{ }, {<i>p</i>}, {<i>q</i>}, {<i>p</i>, <i>q</i>}'], 'D'),
  BS_K1('T4K1-12', 4, 'Mengaplikasi', 'S', 'n(A ∪ B) = 14 + 12 − 5 = 21; n(A ∪ B)′ = 30 − 21',
    'Diberi <i>n</i>(ξ) = 30, <i>n</i>(A) = 14, <i>n</i>(B) = 12 dan <i>n</i>(A ∩ B) = 5. Cari <i>n</i>(A ∪ B)′.', 'Given <i>n</i>(ξ) = 30, <i>n</i>(A) = 14, <i>n</i>(B) = 12 and <i>n</i>(A ∩ B) = 5. Find <i>n</i>(A ∪ B)′.',
    ['4', '9', '16', '21'], 'B'),
  BS_K1('T4K1-13', 5, 'Memahami', 'R', 'Hasil tambah darjah = 2 × bilangan tepi (gelung dikira dua darjah)',
    'Suatu graf mempunyai 5 bucu dan 7 tepi termasuk satu gelung. Hitung hasil tambah darjah graf itu.', 'A graph has 5 vertices and 7 edges including one loop. Calculate the sum of degrees of the graph.',
    ['7', '12', '14', '15'], 'C'),
  BS_K1('T4K1-14', 5, 'Memahami', 'R', 'Pokok dengan v bucu mempunyai v − 1 tepi',
    'Sebatang pokok mempunyai 9 bucu. Berapakah bilangan tepi pokok itu?', 'A tree has 9 vertices. How many edges does the tree have?',
    ['7', '8', '9', '10'], 'B'),
  BS_K1('T4K1-15', 6, 'Mengaplikasi', 'S', 'Tolak 3, darab −1 dan terbalikkan simbol ketaksamaan',
    'Selesaikan −7 ≤ 3 − <i>x</i> &lt; −2.', 'Solve −7 ≤ 3 − <i>x</i> &lt; −2.',
    ['−5 &lt; <i>x</i> ≤ 10', '−10 ≤ <i>x</i> &lt; −5', '5 ≤ <i>x</i> &lt; 10', '5 &lt; <i>x</i> ≤ 10'], 'D'),
  BS_K1('T4K1-16', 6, 'Menganalisis', 'S', 'Uji setiap titik: (2, 3) memuaskan kedua-dua ketaksamaan',
    'Antara titik berikut, yang manakah memuaskan kedua-dua ketaksamaan <i>y</i> ≤ 2<i>x</i> + 1 dan <i>x</i> + <i>y</i> &gt; 4?', 'Which of the following points satisfies both inequalities <i>y</i> ≤ 2<i>x</i> + 1 and <i>x</i> + <i>y</i> &gt; 4?',
    ['(1, 4)', '(0, 5)', '(2, 3)', '(3, 1)'], 'C'),
  BS_K1('T4K1-17', 7, 'Mengaplikasi', 'S', 'Nyahpecutan = h ÷ 15 = 0.8',
    'Sebuah kereta bergerak dengan laju <i>h</i> m s⁻¹ dan mengalami nyahpecutan seragam 0.8 m s⁻² sehingga berhenti dalam masa 15 saat. Hitung nilai <i>h</i>.', 'A car moving at <i>h</i> m s⁻¹ undergoes a uniform deceleration of 0.8 m s⁻² until it stops in 15 seconds. Calculate the value of <i>h</i>.',
    ['−12', '1.2', '12', '18.75'], 'C'),
  BS_K1('T4K1-18', 7, 'Mengaplikasi', 'R', 'Laju purata = 90 ÷ 1.25',
    'Encik Rizal memandu sejauh 90 km dalam masa 1 jam 15 minit. Hitung laju purata, dalam km j⁻¹, perjalanan itu.', 'Encik Rizal drives 90 km in 1 hour 15 minutes. Calculate the average speed, in km h⁻¹, of the journey.',
    ['60', '72', '75', '78'], 'B'),
  BS_K1('T4K1-19', 8, 'Menganalisis', 'T', 'Min 8 → 4x + 28 = 48, x = 5; data 7, 6, 9, 9, 5, 12; median 8, mod 9',
    'Set data berikut mempunyai min 8.<br>(<i>x</i> + 2), 6, (2<i>x</i> − 1), 9, <i>x</i>, 12<br>Hitung hasil tambah median dan mod bagi set data itu.', 'The following data set has a mean of 8.<br>(<i>x</i> + 2), 6, (2<i>x</i> − 1), 9, <i>x</i>, 12<br>Calculate the sum of the median and the mode of the data set.',
    ['15', '16', '17', '18'], 'C'),
  BS_K1('T4K1-20', 8, 'Mengaplikasi', 'S', 'Q1 = 7.5, Q3 = 16.5',
    'Hitung julat antara kuartil bagi data berikut.<br>3, 7, 8, 10, 12, 15, 18, 20', 'Calculate the interquartile range of the following data.<br>3, 7, 8, 10, 12, 15, 18, 20',
    ['8', '9', '10', '17'], 'B'),
  BS_K1('T4K1-21', 8, 'Mengaplikasi', 'S', 'σ = RT(Σx²/n − (Σx/n)²) = RT(68 − 64)',
    'Bagi suatu set data dengan 5 nilai, Σ<i>x</i> = 40 dan Σ<i>x</i>² = 340. Hitung sisihan piawai set data itu.', 'For a data set with 5 values, Σ<i>x</i> = 40 and Σ<i>x</i>² = 340. Calculate the standard deviation of the data set.',
    ['2', '4', '8', '16'], 'A'),
  BS_K1('T4K1-22', 9, 'Mengaplikasi', 'R', '4 guru perempuan sekolah N daripada 16 guru',
    'Sekolah M mempunyai 3 orang guru matematik lelaki dan 5 orang guru matematik perempuan. Sekolah N mempunyai 4 orang guru matematik lelaki dan 4 orang guru matematik perempuan. Seorang guru dipilih secara rawak daripada kedua-dua sekolah. Apakah kebarangkalian seorang guru perempuan dari sekolah N dipilih?', 'School M has 3 male and 5 female Mathematics teachers. School N has 4 male and 4 female Mathematics teachers. A teacher is chosen at random from both schools. What is the probability that a female teacher from school N is chosen?',
    ['FR(1|4)', 'FR(1|2)', 'FR(9|16)', 'FR(5|16)'], 'A'),
  BS_K1('T4K1-23', 9, 'Mengaplikasi', 'S', 'P(A′ ∩ B′) = 0.6 × 0.5',
    'A dan B ialah dua peristiwa tak bersandar dengan P(A) = 0.4 dan P(B) = 0.5. Cari kebarangkalian kedua-dua peristiwa tidak berlaku.', 'A and B are two independent events with P(A) = 0.4 and P(B) = 0.5. Find the probability that neither event occurs.',
    ['0.1', '0.2', '0.3', '0.5'], 'C'),
  BS_K1('T4K1-24', 9, 'Menganalisis', 'T', 'RM15 = RM10 + RM5 dalam dua susunan: 2 × FR(4|12) × FR(3|11)',
    'Dalam dompet Aina terdapat 4 keping wang kertas RM10, 3 keping RM5 dan 5 keping RM1. Dia memilih dua keping wang kertas secara rawak, satu demi satu, untuk membayar RM15. Cari kebarangkalian dia membayar jumlah yang tepat.', 'In Aina\'s wallet there are 4 RM10 notes, 3 RM5 notes and 5 RM1 notes. She picks two notes at random, one after the other, to pay RM15. Find the probability that she pays the exact amount.',
    ['FR(1|12)', 'FR(1|11)', 'FR(2|11)', 'FR(12|121)'], 'C'),
  BS_K1('T4K1-25', 10, 'Mengingat', 'R', 'Matlamat jangka pendek dicapai dalam tempoh kurang daripada setahun',
    'Matlamat kewangan jangka pendek ialah matlamat yang dicapai dalam tempoh', 'A short-term financial goal is a goal achieved within a period of',
    ['kurang daripada setahun', '1 hingga 5 tahun', '5 hingga 10 tahun', 'lebih daripada 10 tahun'], 'A',
    ['less than one year', '1 to 5 years', '5 to 10 years', 'more than 10 years']),
  BS_K1('T4K1-26', 10, 'Mengaplikasi', 'R', 'Aliran tunai = pendapatan − simpanan − perbelanjaan tetap − perbelanjaan tidak tetap',
    'Pendapatan bulanan Puan Nora ialah RM4 500. Dia menyimpan RM450 sebulan. Perbelanjaan tetapnya ialah RM1 800 dan perbelanjaan tidak tetapnya ialah RM2 100. Hitung aliran tunai bulanannya.', 'Puan Nora\'s monthly income is RM4 500. She saves RM450 a month. Her fixed expenses are RM1 800 and her variable expenses are RM2 100. Calculate her monthly cash flow.',
    ['RM600', 'RM150', 'RM2 250', '−RM300'], 'B'),
  BS_K1('T4K1-27', 10, 'Mengaplikasi', 'S', 'A = P + Prt = 60 000 + 60 000(0.04)(5); bahagi 60 bulan',
    'Encik Hafiz membuat pinjaman peribadi sebanyak RM60 000 dengan kadar faedah sama rata 4% setahun selama 5 tahun. Hitung bayaran ansuran bulanannya.', 'Encik Hafiz takes a personal loan of RM60 000 at a flat interest rate of 4% per annum for 5 years. Calculate his monthly instalment.',
    ['RM1 000', 'RM1 040', 'RM1 200', 'RM1 400'], 'C')
);

/* ================= KERTAS 2 · BAHAGIAN C (T4) ================= */
Object.assign(BS_FIG, {
  T4Z_02: bsLine({ w: 270, h: 160, xm: 220, ym: 11, p: [[0, 0], [40, 9], [120, 9], [200, 0]], gx: [[40, 9], [120, 9]], gy: [[120, 9]], tx: [[40], [120], [200]], ty: [[9, '<tspan font-style="italic">v</tspan>']], xl: 'Masa (s)', yl: 'Laju (m s⁻¹)', alt: 'Graf laju-masa Ali: 0 ke v m/s dalam 40 s, seragam v m/s hingga 120 s, berhenti pada 200 s' })
});
BS_T4.push(
  { id: 'T4Z-01', bhg: 'Z', bab: 6, babs: [6, 9, 8], parts: [
    { l: '(a)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Pak Rahim ingin menanam pokok durian dan pokok rambutan di dusunnya. Harga sebatang anak pokok durian ialah RM18 dan sebatang anak pokok rambutan ialah RM12. Diberi <i>x</i> ialah bilangan anak pokok durian dan <i>y</i> ialah bilangan anak pokok rambutan. Tulis tiga ketaksamaan linear berdasarkan syarat berikut:<br>(i) Jumlah anak pokok sekurang-kurangnya 15 batang.<br>(ii) Jumlah kos tidak melebihi RM540.<br>(iii) Bilangan anak pokok durian tidak melebihi bilangan anak pokok rambutan.', qe: 'Pak Rahim wants to plant durian and rambutan trees in his orchard. The price of a durian sapling is RM18 and a rambutan sapling is RM12. Given <i>x</i> is the number of durian saplings and <i>y</i> is the number of rambutan saplings. Write three linear inequalities based on the following conditions:<br>(i) The total number of saplings is at least 15.<br>(ii) The total cost does not exceed RM540.<br>(iii) The number of durian saplings does not exceed the number of rambutan saplings.',
      sk: '<i>x</i> + <i>y</i> ≥ 15 <b>P1</b><br>18<i>x</i> + 12<i>y</i> ≤ 540 atau 3<i>x</i> + 2<i>y</i> ≤ 90 <b>P1</b><br><i>y</i> ≥ <i>x</i> <b>P1</b>' },
    { l: '(b)', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Menggunakan skala 2 cm kepada 5 batang pokok pada kedua-dua paksi, lukis dan lorek rantau yang memuaskan sistem ketaksamaan di (a).', qe: 'Using a scale of 2 cm to 5 trees on both axes, draw and shade the region that satisfies the system of inequalities in (a).', ruang: 110,
      sk: 'Paksi dengan skala seragam <b>P1</b><br>Sekurang-kurangnya dua garis betul <b>K1</b><br>Ketiga-tiga garis <i>x</i> + <i>y</i> = 15, 3<i>x</i> + 2<i>y</i> = 90 dan <i>y</i> = <i>x</i> betul <b>K1</b><br>Rantau berlorek betul <b>N1</b>' },
    { l: '(c)', m: 3, aras: 'T', kon: 'Menganalisis', q: 'Daripada graf,<br>(i) tentukan julat bilangan pokok rambutan yang boleh ditanam jika Pak Rahim menanam 12 batang pokok durian,<br>(ii) nyatakan kos maksimum yang boleh dibelanjakan oleh Pak Rahim.', qe: 'From the graph,<br>(i) determine the range of the number of rambutan trees that can be planted if Pak Rahim plants 12 durian trees,<br>(ii) state the maximum cost that Pak Rahim can spend.',
      sk: '(i) 12 ≤ <i>y</i> ≤ 27 <b>K1 N1</b><br>(ii) RM540 <b>N1</b>' },
    { l: '(d)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Kebarangkalian sebatang pokok durian berbuah ialah 0.45 dan kebarangkalian sebatang pokok rambutan berbuah ialah 0.8. Selepas beberapa tahun, terdapat 20 batang pokok durian dan 25 batang pokok rambutan yang membesar dengan subur. Hitung bilangan pokok yang dijangka berbuah.', qe: 'The probability that a durian tree bears fruit is 0.45 and the probability that a rambutan tree bears fruit is 0.8. After a few years, there are 20 durian trees and 25 rambutan trees growing well. Calculate the number of trees expected to bear fruit.',
      sk: '(0.45 × 20) + (0.8 × 25) <b>K1</b><br>29 <b>N1</b>' },
    { l: '(e)', m: 3, aras: 'T', kon: 'Mengaplikasi', q: 'Hasil durian Pak Rahim terdiri daripada tiga jenis. Durian Kampung seberat 30 kg dijual pada RM12 sekilogram, durian Musang King seberat 40 kg dijual pada RM45 sekilogram dan durian Sultan seberat 50 kg dijual pada RM28 sekilogram.<br>(i) Nyatakan julat, dalam kg, bagi berat durian itu.<br>(ii) Hitung min harga, dalam RM sekilogram, bagi ketiga-tiga jenis durian itu.', qe: 'Pak Rahim\'s durian harvest consists of three types. 30 kg of Kampung durian is sold at RM12 per kilogram, 40 kg of Musang King durian is sold at RM45 per kilogram and 50 kg of Sultan durian is sold at RM28 per kilogram.<br>(i) State the range, in kg, of the mass of the durians.<br>(ii) Calculate the mean price, in RM per kilogram, of the three types of durian.',
      sk: '(i) 20 kg <b>P1</b><br>(ii) FR(30(12) + 40(45) + 50(28)|120) <b>K1</b><br>RM29.67 <b>N1</b>' }] },
  { id: 'T4Z-02', bhg: 'Z', bab: 7, babs: [7, 5], parts: [
    { l: '(a)', m: 5, aras: 'S', kon: 'Mengaplikasi', q: 'Fakhrul membina sebuah layang-layang ABCD dengan pepenjuru AC = 60 cm dan BD = 48 cm. Pepenjuru AC membahagi dua sama serenjang pepenjuru BD di titik O, dengan AO : OC = 1 : 2. Hitung<br>(i) luas layang-layang itu,<br>(ii) perimeter layang-layang itu.', qe: 'Fakhrul builds a kite ABCD with diagonals AC = 60 cm and BD = 48 cm. Diagonal AC is the perpendicular bisector of diagonal BD at point O, with AO : OC = 1 : 2. Calculate<br>(i) the area of the kite,<br>(ii) the perimeter of the kite.',
      sk: '(i) FR(1|2) × 60 × 48 <b>K1</b><br>1 440 cm² <b>N1</b><br>(ii) AB = RT(20² + 24²) = 31.24 cm atau BC = RT(40² + 24²) = 46.65 cm <b>K1</b><br>2(31.24 + 46.65) <b>K1</b><br>155.78 cm <b>N1</b>' },
    { fig: 'T4Z_02', l: '(b)', m: 6, aras: 'T', kon: 'Mengaplikasi', q: 'Rajah menunjukkan graf laju-masa Fakhrul berbasikal ke padang. Jumlah jarak yang dilalui ialah 1 260 m.<br>(i) Cari nilai <i>v</i>.<br>(ii) Cari nyahpecutan, dalam m s⁻², dalam 80 saat terakhir.<br>(iii) Huraikan gerakan Fakhrul bagi tempoh 40 saat hingga 120 saat.', qe: 'The diagram shows the speed-time graph of Fakhrul cycling to the field. The total distance travelled is 1 260 m.<br>(i) Find the value of <i>v</i>.<br>(ii) Find the deceleration, in m s⁻², in the last 80 seconds.<br>(iii) Describe Fakhrul\'s motion for the period of 40 seconds to 120 seconds.',
      sk: '(i) FR(1|2)(40)<i>v</i> + 80<i>v</i> + FR(1|2)(80)<i>v</i> = 1 260 <b>K1</b><br>140<i>v</i> = 1 260 <b>K1</b><br><i>v</i> = 9 <b>N1</b><br>(ii) FR(9|80) <b>K1</b><br>0.1125 m s⁻² <b>N1</b><br>(iii) Bergerak dengan laju seragam 9 m s⁻¹ selama 80 saat <b>P1</b>' },
    { l: '(c)', m: 4, aras: 'S', kon: 'Menganalisis', q: 'Selepas bermain, Fakhrul dan rakannya ingin berbasikal dari lokasi A ke kedai minuman D. Masa, dalam minit, bagi laluan sehala adalah seperti berikut.<br>A → B: 5; A → F: 8; B → C: 6; B → E: 10; C → D: 4; E → D: 5; F → E: 3<br>(i) Lukis satu graf terarah dan berpemberat yang mewakili semua laluan itu.<br>(ii) Nyatakan laluan yang paling pantas dan masa, dalam minit, yang diambil.', qe: 'After playing, Fakhrul and his friend want to cycle from location A to the drink shop D. The time, in minutes, for each one-way route is as follows.<br>A → B: 5; A → F: 8; B → C: 6; B → E: 10; C → D: 4; E → D: 5; F → E: 3<br>(i) Draw a directed and weighted graph to represent all the routes.<br>(ii) State the fastest route and the time, in minutes, taken.', ruang: 55,
      sk: '(i) Semua bucu dan tepi betul <b>P1</b><br>Semua arah dan pemberat betul <b>P1</b><br>(ii) A → B → C → D <b>P1</b><br>15 minit <b>N1</b>' }] }
);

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

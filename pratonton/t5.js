'use strict';
/* =================== BANK SOALAN · TINGKATAN 5 · SET PERMULAAN (format SPM 1449) ===================
   19 Dis 2026 · Draf Claude untuk disemak cikgu. Soalan asal (tidak disalin dari kertas sebenar).
   Kertas 1: bhg 'A'. Kertas 2: 'X' = Bahagian A, 'Y' = Bahagian B, 'Z' = Bahagian C (pilih satu).
   Kadar cukai dan syarat insurans dinyatakan dalam soalan (bukan kadar rasmi semasa).
   Matriks: MX([[a, b], [c, d]]) → kurungan grid. Bab ikut BAB[5] dalam bank.js. */
const MX = rows => `<span class="mx" style="grid-template-columns:repeat(${rows[0].length},auto)">${rows.flat().map(c => `<span>${typeof c === 'number' && c < 0 ? '−' + -c : c}</span>`).join('')}</span>`;
const T5O = (id, bab, aras, q, pil, jaw, sk) => ({ id: 't5-' + id, bhg: 'A', bab, aras, m: 1, q, pil, jaw, sk });
const T5S = (id, bhg, bab, q, parts) => Object.assign({ id: 't5-' + id, bhg, q }, Array.isArray(bab) ? { babs: bab, bab: bab[0] } : { bab },
  { parts: parts.map(([l, q, m, aras, sk]) => ({ l, q, m, aras, sk })) });

var BS_T5 = [
  /* ---------- Kertas 1: objektif ---------- */
  T5O('k1-01', 1, 'R', 'Diberi y berubah secara langsung dengan x dan y = 12 apabila x = 4. Cari nilai y apabila x = 7.', ['3', '16', '21', '28'], 'C', 'k = 3; y = 3(7) = 21'),
  T5O('k1-02', 1, 'T', 'Diberi p berubah secara songsang dengan kuasa dua q dan p = 4 apabila q = 3. Cari nilai p apabila q = 6.', ['1', '2', '8', '16'], 'A', 'k = 4 × 9 = 36; p = FR(36|36) = 1'),
  T5O('k1-03', 2, 'R', `Nyatakan peringkat bagi matriks ${MX([[1, 2, 3], [4, 5, 6]])}.`, ['2 × 3', '3 × 2', '6 × 1', '2 × 2'], 'A', '2 baris, 3 lajur'),
  T5O('k1-04', 2, 'S', `${MX([[2, 1], [3, 4]])} − ${MX([[1, 5], [2, 0]])} =`, [MX([[1, -4], [1, 4]]), MX([[1, 4], [1, 4]]), MX([[3, 6], [5, 4]]), MX([[1, -4], [-1, 4]])], 'A', 'Tolak unsur sepadan'),
  T5O('k1-05', 3, 'R', 'Antara berikut, yang manakah BUKAN insurans am?', ['Insurans kebakaran', 'Insurans motor', 'Insurans hayat', 'Insurans perjalanan'], 'C', 'Insurans hayat ialah insurans hayat, bukan insurans am.'),
  T5O('k1-06', 3, 'S', 'Sebuah polisi insurans kereta mempunyai deduktibel sebanyak RM500. Jumlah kerugian yang dituntut ialah RM3 200. Berapakah bayaran pampasan yang diterima?', ['RM500', 'RM2 700', 'RM3 200', 'RM3 700'], 'B', '3 200 − 500 = 2 700'),
  T5O('k1-07', 4, 'R', 'Cukai manakah yang dikenakan oleh pihak berkuasa tempatan?', ['Cukai pendapatan', 'Cukai jalan', 'Cukai pintu', 'Cukai jualan'], 'C', 'Cukai pintu dikutip oleh pihak berkuasa tempatan.'),
  T5O('k1-08', 4, 'S', 'Harga sebuah pembakar roti ialah RM480. Cukai jualan sebanyak 10% dikenakan. Berapakah harga yang perlu dibayar?', ['RM48', 'RM432', 'RM528', 'RM580'], 'C', '480 × 1.1 = 528'),
  T5O('k1-09', 5, 'T', 'P′ ialah imej bagi P di bawah suatu pembesaran dengan faktor skala 3. Luas P ialah 8 cm<sup>2</sup>. Hitung luas P′.', ['11 cm<sup>2</sup>', '24 cm<sup>2</sup>', '27 cm<sup>2</sup>', '72 cm<sup>2</sup>'], 'D', '8 × 3<sup>2</sup> = 72'),
  T5O('k1-10', 5, 'R', 'Titik (3, −1) dipetakan di bawah pembesaran pada pusat (0, 0) dengan faktor skala 2. Cari koordinat imejnya.', ['(6, −2)', '(5, 1)', '(1.5, −0.5)', '(−6, 2)'], 'A', 'Darab koordinat dengan 2'),
  T5O('k1-11', 6, 'R', 'Nilai sin 150° ialah', ['0.5', '−0.5', '0.866', '−0.866'], 'A', 'sin 150° = sin 30°'),
  T5O('k1-12', 6, 'T', 'Diberi kos θ = −0.6 dan 180° ≤ θ ≤ 270°. Cari nilai tan θ.', ['FR(4|3)', '−FR(4|3)', 'FR(3|4)', '−FR(3|4)'], 'A', 'Sukuan III: sin θ = −0.8; tan θ = FR(−0.8|−0.6) = FR(4|3)'),
  T5O('k1-13', 7, 'R', 'Jadual kekerapan menunjukkan selang kelas 10 – 19 (kekerapan 4), 20 – 29 (kekerapan 6) dan 30 – 39 (kekerapan 10). Nyatakan kelas mod.', ['10 – 19', '20 – 29', '30 – 39', '20 – 39'], 'C', 'Kekerapan tertinggi'),
  T5O('k1-14', 7, 'S', 'Data terkumpul: 1 – 5 (kekerapan 2), 6 – 10 (kekerapan 3), 11 – 15 (kekerapan 5). Hitung min anggaran.', ['8', '9.5', '10', '13'], 'B', '(2×3 + 3×8 + 5×13) ÷ 10 = 95 ÷ 10 = 9.5'),
  T5O('k1-15', 8, 'R', 'Antara berikut, yang manakah langkah pertama dalam proses pemodelan matematik?', ['Membuat andaian dan mengenal pasti pemboleh ubah', 'Mengenal pasti dan mendefinisi masalah', 'Menentusahkan dan mentafsir penyelesaian', 'Melaporkan dapatan'], 'B', 'Kenal pasti masalah dahulu.'),
  T5O('k1-16', 8, 'T', 'Harga sebuah telefon pintar menyusut 20% setiap tahun. Harga asalnya RM2 000. Model yang mewakili harga, P, selepas t tahun ialah', ['P = 2 000(0.2)<sup>t</sup>', 'P = 2 000(0.8)<sup>t</sup>', 'P = 2 000 − 0.8t', 'P = 2 000(1.2)<sup>t</sup>'], 'B', 'Baki 80% setiap tahun'),

  /* ---------- Kertas 2 · Bahagian A (X) ---------- */
  T5S('k2a-01', 'X', 1, 'Diberi y berubah secara langsung dengan kuasa dua x dan y = 18 apabila x = 3.', [
    ['(a)', 'Ungkapkan y dalam sebutan x.', 2, 'R', 'k = FR(18|9) = 2; y = 2x<sup>2</sup>'],
    ['(b)', 'Cari nilai x apabila y = 50, dengan keadaan x &gt; 0.', 2, 'S', 'x<sup>2</sup> = 25 → x = 5']]),
  T5S('k2a-02', 'X', 1, 'Masa, t jam, untuk menyiapkan satu kerja berubah secara songsang dengan bilangan pekerja, n. Enam orang pekerja dapat menyiapkan kerja itu dalam masa 10 jam.', [
    ['(a)', 'Ungkapkan t dalam sebutan n.', 2, 'R', 'k = 60; t = FR(60|n)'],
    ['(b)', 'Berapakah bilangan pekerja yang diperlukan untuk menyiapkan kerja itu dalam masa 4 jam?', 2, 'S', 'n = FR(60|4) = 15']]),
  T5S('k2a-03', 'X', 2, `Diberi matriks A = ${MX([[3, 2], [1, 4]])}.`, [
    ['(a)', 'Cari 2A.', 1, 'R', MX([[6, 4], [2, 8]])],
    ['(b)', 'Cari matriks songsang bagi A.', 3, 'S', `|A| = 12 − 2 = 10; A<sup>−1</sup> = FR(1|10)${MX([[4, -2], [-1, 3]])}`]]),
  T5S('k2a-04', 'X', 2, 'Diberi persamaan linear serentak 2x + y = 7 dan x − y = 2.', [
    ['(a)', 'Tulis persamaan itu dalam bentuk persamaan matriks.', 1, 'R', `${MX([[2, 1], [1, -1]])}${MX([['x'], ['y']])} = ${MX([[7], [2]])}`],
    ['(b)', 'Seterusnya, menggunakan kaedah matriks, hitung nilai x dan nilai y.', 3, 'S', `Penentu = −2 − 1 = −3; ${MX([['x'], ['y']])} = FR(1|−3)${MX([[-1, -1], [-1, 2]])}${MX([[7], [2]])} → x = 3, y = 1`]]),
  T5S('k2a-05', 'X', 3, 'Nilai boleh insurans sebuah rumah ialah RM400 000. Polisi insurans kebakarannya mempunyai peruntukan ko-insurans 80% dan deduktibel RM2 000. Pemilik rumah itu menginsuranskan rumahnya sebanyak RM300 000.', [
    ['(a)', 'Hitung jumlah insurans yang sepatutnya dibeli mengikut peruntukan ko-insurans.', 1, 'R', '80% × 400 000 = RM320 000'],
    ['(b)', 'Kebakaran menyebabkan kerugian sebanyak RM40 000. Hitung bayaran pampasan yang diterima.', 3, 'T', 'FR(300 000|320 000) × 40 000 − 2 000 = 37 500 − 2 000 = RM35 500']]),
  T5S('k2a-06', 'X', 4, 'Pendapatan bercukai Encik Rahim ialah RM58 000. Gunakan kadar berikut: bagi pendapatan bercukai RM50 001 hingga RM70 000, cukai ke atas RM50 000 yang pertama ialah RM1 800 dan kadar bagi baki ialah 13%.', [
    ['(a)', 'Hitung cukai pendapatan Encik Rahim sebelum rebat.', 3, 'S', '1 800 + 13% × 8 000 = 1 800 + 1 040 = RM2 840'],
    ['(b)', 'Encik Rahim layak menerima rebat zakat sebanyak RM400. Hitung cukai pendapatan yang perlu dibayar.', 1, 'R', '2 840 − 400 = RM2 440']]),
  T5S('k2a-07', 'X', 5, 'Titik A(2, 3) dipetakan di bawah translasi VC(4|−1) diikuti dengan pantulan pada paksi-x.', [
    ['(a)', 'Nyatakan imej bagi A di bawah translasi itu.', 1, 'R', '(6, 2)'],
    ['(b)', 'Nyatakan imej bagi A di bawah gabungan transformasi itu.', 1, 'R', '(6, −2)'],
    ['(c)', 'Suatu pembesaran pada pusat O memetakan titik B(4, 2) kepada B′(−2, −1). Cari faktor skala pembesaran itu.', 2, 'S', 'k = FR(−2|4) = −FR(1|2)']]),
  T5S('k2a-08', 'X', 6, '', [
    ['(a)', 'Nyatakan nilai maksimum bagi y = 3 sin x.', 1, 'R', '3'],
    ['(b)', 'Nyatakan tempoh bagi graf y = sin 2x.', 1, 'S', '180°'],
    ['(c)', 'Selesaikan sin x = −0.5 bagi 0° ≤ x ≤ 360°.', 2, 'T', 'Sudut rujukan 30°; sukuan III dan IV: x = 210°, 330°']]),
  T5S('k2a-09', 'X', 7, 'Jisim, dalam kg, bagi 20 orang murid: 40 – 44 (kekerapan 2), 45 – 49 (kekerapan 7), 50 – 54 (kekerapan 8), 55 – 59 (kekerapan 3).', [
    ['(a)', 'Hitung min anggaran jisim murid.', 3, 'S', '(2×42 + 7×47 + 8×52 + 3×57) ÷ 20 = 1 000 ÷ 20 = 50 kg'],
    ['(b)', 'Nyatakan kelas median.', 1, 'R', 'Kekerapan longgokan 2, 9, 17, 20; kedudukan ke-10.5 → 50 – 54']]),
  T5S('k2a-10', 'X', 8, 'Seutas dawai sepanjang 40 cm dibengkokkan untuk membentuk sebuah segi empat tepat dengan lebar x cm.', [
    ['(a)', 'Bina model matematik bagi luas, A cm<sup>2</sup>, segi empat tepat itu dalam sebutan x.', 2, 'S', 'Panjang = 20 − x; A = x(20 − x) = 20x − x<sup>2</sup>'],
    ['(b)', 'Cari nilai x yang memberikan luas maksimum dan nyatakan luas maksimum itu.', 2, 'T', 'Paksi simetri x = 10; A = 100 cm<sup>2</sup>']]),

  /* ---------- Kertas 2 · Bahagian B (Y) ---------- */
  T5S('k2b-01', 'Y', 2, 'Sebuah gerai menjual x bungkus nasi lemak pada harga RM3 sebungkus dan y keping roti canai pada harga RM2 sekeping. Pada hari Isnin, gerai itu menjual 50 item dengan jumlah jualan RM130.', [
    ['(a)', 'Tulis dua persamaan linear yang mewakili maklumat di atas.', 2, 'R', 'x + y = 50; 3x + 2y = 130'],
    ['(b)', 'Tulis persamaan itu dalam bentuk persamaan matriks.', 1, 'R', `${MX([[1, 1], [3, 2]])}${MX([['x'], ['y']])} = ${MX([[50], [130]])}`],
    ['(c)', 'Menggunakan kaedah matriks, hitung nilai x dan nilai y.', 4, 'S', `Penentu = 2 − 3 = −1; ${MX([['x'], ['y']])} = FR(1|−1)${MX([[2, -1], [-3, 1]])}${MX([[50], [130]])} → x = 30, y = 20`],
    ['(d)', 'Pada hari Selasa, harga nasi lemak naik 50 sen dan bilangan item yang dijual sama seperti hari Isnin. Hitung jumlah jualan pada hari Selasa.', 2, 'S', '30 × 3.50 + 20 × 2 = RM145']]),
  T5S('k2b-02', 'Y', 4, '', [
    ['(a)', 'Nilai tahunan sebuah rumah ialah RM14 400. Kadar cukai pintu ialah 6%. Hitung cukai pintu setahun.', 2, 'R', '6% × 14 400 = RM864'],
    ['(b)', 'Cukai pintu itu dibayar dua kali setahun dengan jumlah yang sama. Hitung setiap bayaran.', 1, 'R', 'RM432'],
    ['(c)', 'Sebuah peti sejuk berharga RM2 400 dikenakan cukai jualan 10%. Hitung harga yang perlu dibayar.', 2, 'S', '2 400 × 1.1 = RM2 640'],
    ['(d)', 'Pendapatan bercukai Puan Aida ialah RM42 000. Gunakan kadar berikut: bagi pendapatan bercukai RM35 001 hingga RM50 000, cukai ke atas RM35 000 yang pertama ialah RM600 dan kadar bagi baki ialah 8%. Dia membayar zakat RM300. Hitung cukai pendapatan yang perlu dibayar.', 4, 'T', '600 + 8% × 7 000 = RM1 160; 1 160 − 300 = RM860']]),
  T5S('k2b-03', 'Y', 5, 'Segi tiga PQR mempunyai bucu P(1, 1), Q(3, 1) dan R(1, 4).', [
    ['(a)', 'Nyatakan imej bagi titik P di bawah putaran 90° ikut arah jam pada pusat O.', 2, 'R', '(1, −1)'],
    ['(b)', 'PQR dipetakan di bawah pembesaran pada pusat O dengan faktor skala 2. Nyatakan koordinat imej bagi R.', 2, 'R', '(2, 8)'],
    ['(c)', 'Hitung luas segi tiga PQR.', 1, 'R', 'FR(1|2) × 2 × 3 = 3 unit<sup>2</sup>'],
    ['(d)', 'Hitung luas imej bagi PQR di bawah pembesaran di (b).', 2, 'S', '3 × 2<sup>2</sup> = 12 unit<sup>2</sup>'],
    ['(e)', 'Suatu pembesaran lain dengan faktor skala k, k &gt; 0, menghasilkan imej berluas 27 unit<sup>2</sup>. Cari nilai k.', 2, 'T', 'k<sup>2</sup> = 9 → k = 3']]),
  T5S('k2b-04', 'Y', 6, 'Diberi fungsi y = 2 kos x + 1 bagi 0° ≤ x ≤ 360°.', [
    ['(a)', 'Lengkapkan nilai y bagi x = 0°, 90°, 180°, 270° dan 360°.', 2, 'R', '3, 1, −1, 1, 3'],
    ['(b)', 'Nyatakan nilai maksimum dan nilai minimum bagi y.', 2, 'R', 'Maksimum 3, minimum −1'],
    ['(c)', 'Nyatakan amplitud graf fungsi itu.', 1, 'R', '2'],
    ['(d)', 'Cari nilai-nilai x apabila y = 2.', 4, 'T', 'kos x = 0.5 → x = 60°, 300°']]),
  T5S('k2b-05', 'Y', 7, 'Masa, dalam minit, yang diambil oleh 30 orang murid untuk menyiapkan satu tugasan: 0 – 9 (kekerapan 4), 10 – 19 (kekerapan 8), 20 – 29 (kekerapan 10), 30 – 39 (kekerapan 6), 40 – 49 (kekerapan 2).', [
    ['(a)', 'Hitung min anggaran masa.', 3, 'S', '(4×4.5 + 8×14.5 + 10×24.5 + 6×34.5 + 2×44.5) ÷ 30 = 675 ÷ 30 = 22.5 minit'],
    ['(b)', 'Bina jadual kekerapan longgokan dengan sempadan atas bagi setiap kelas.', 2, 'R', '9.5: 4; 19.5: 12; 29.5: 22; 39.5: 28; 49.5: 30'],
    ['(c)', 'Hitung peratus murid yang mengambil masa sekurang-kurangnya 30 minit.', 2, 'S', 'FR(8|30) × 100% = 26.67%'],
    ['(d)', 'Guru mahu sekurang-kurangnya 75% murid siap dalam had masa yang ditetapkan. Berdasarkan jadual, nyatakan sempadan atas terkecil yang memenuhi syarat ini. Beri sebab.', 2, 'T', '75% × 30 = 22.5; kekerapan longgokan 28 ≥ 22.5 pada 39.5 minit (22 pada 29.5 tidak cukup)']]),

  /* ---------- Kertas 2 · Bahagian C (Z), jawab satu ---------- */
  T5S('k2c-01', 'Z', [1, 8], 'Kos penghantaran bungkusan, C (RM), oleh Syarikat P berubah secara langsung dengan jisim bungkusan, m kg, dan jarak, d km. Kosnya ialah RM24 bagi bungkusan 2 kg yang dihantar sejauh 100 km.', [
    ['(a)', 'Ungkapkan C dalam sebutan m dan d.', 3, 'R', 'k = FR(24|200) = 0.12; C = 0.12md'],
    ['(b)', 'Hitung kos menghantar bungkusan 5 kg sejauh 250 km.', 2, 'R', '0.12 × 5 × 250 = RM150'],
    ['(c)', 'Syarikat Q mengenakan caj tetap RM20 dan RM0.10 bagi setiap unit md. Bina model kos, D (RM), bagi Syarikat Q.', 2, 'S', 'D = 20 + 0.1md'],
    ['(d)', 'Bagi md = 400, bandingkan kos kedua-dua syarikat dan cadangkan syarikat yang lebih murah.', 3, 'S', 'C = RM48, D = RM60; Syarikat P lebih murah'],
    ['(e)', 'Cari nilai md apabila kos kedua-dua syarikat adalah sama. Terangkan maksud nilai ini kepada pelanggan.', 5, 'T', '0.12md = 20 + 0.1md → md = 1 000; jika md &gt; 1 000, Syarikat Q lebih murah; jika md &lt; 1 000, Syarikat P lebih murah']]),
  T5S('k2c-02', 'Z', [3, 4], 'Puan Nora memiliki polisi insurans perubatan dengan deduktibel RM1 000 dan peruntukan ko-insurans 80/20 (syarikat insurans menanggung 80%). Bil hospitalnya ialah RM16 000.', [
    ['(a)', 'Hitung bayaran yang ditanggung oleh syarikat insurans.', 4, 'S', '(16 000 − 1 000) × 80% = RM12 000'],
    ['(b)', 'Hitung jumlah kos yang ditanggung oleh Puan Nora.', 2, 'R', '1 000 + 20% × 15 000 = RM4 000'],
    ['(c)', 'Premium tahunan polisi itu ialah RM1 800 dan layak mendapat pelepasan cukai sepenuhnya. Pendapatan bercukai Puan Nora sebelum pelepasan ini ialah RM45 000. Gunakan kadar: bagi RM35 001 hingga RM50 000, cukai ke atas RM35 000 yang pertama ialah RM600 dan kadar bagi baki ialah 8%. Hitung penjimatan cukai hasil daripada pelepasan premium itu.', 5, 'T', 'Sebelum: 600 + 8% × 10 000 = RM1 400; selepas: 600 + 8% × 8 200 = RM1 256; jimat RM144'],
    ['(d)', 'Nyatakan dua sebab seseorang perlu memiliki insurans perubatan.', 2, 'R', 'Contoh: melindungi daripada kos rawatan yang tinggi; tidak perlu menggunakan simpanan sendiri'],
    ['(e)', 'Terangkan maksud deduktibel.', 2, 'R', 'Jumlah kerugian yang ditanggung sendiri oleh pemegang polisi sebelum syarikat insurans membuat bayaran']])
];

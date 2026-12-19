'use strict';
/* =================== BANK SOALAN · TINGKATAN 4 · SET PERMULAAN (format SPM 1449) ===================
   19 Dis 2026 · Draf Claude untuk disemak cikgu. Soalan asal (tidak disalin dari kertas sebenar).
   Kertas 1: bhg 'A' (objektif, 1 markah). Kertas 2: bhg 'X' = Bahagian A, 'Y' = Bahagian B, 'Z' = Bahagian C (pilih satu).
   Bab ikut BAB[4] dalam bank.js. */
const T4O = (id, bab, aras, q, pil, jaw, sk) => ({ id: 't4-' + id, bhg: 'A', bab, aras, m: 1, q, pil, jaw, sk });
const T4S = (id, bhg, bab, q, parts) => Object.assign({ id: 't4-' + id, bhg, q }, Array.isArray(bab) ? { babs: bab, bab: bab[0] } : { bab },
  { parts: parts.map(([l, q, m, aras, sk]) => ({ l, q, m, aras, sk })) });

var BS_T4 = [
  /* ---------- Kertas 1: objektif ---------- */
  T4O('k1-01', 1, 'R', 'Antara berikut, yang manakah fungsi kuadratik?', ['f(x) = 3x − 5', 'f(x) = x<sup>2</sup> − 4x + 1', 'f(x) = FR(2|x) + x', 'f(x) = x<sup>3</sup> + 2'], 'B', 'Kuasa tertinggi x ialah 2.'),
  T4O('k1-02', 1, 'S', 'Punca-punca bagi persamaan x<sup>2</sup> − 5x + 6 = 0 ialah', ['2 dan 3', '−2 dan −3', '1 dan 6', '−1 dan 6'], 'A', '(x − 2)(x − 3) = 0'),
  T4O('k1-03', 2, 'R', 'Tukarkan 25<sub>10</sub> kepada nombor dalam asas dua.', ['11001<sub>2</sub>', '10011<sub>2</sub>', '11010<sub>2</sub>', '10101<sub>2</sub>'], 'A', '25 = 16 + 8 + 1'),
  T4O('k1-04', 2, 'S', 'Nyatakan nilai digit 3 dalam nombor 2314<sub>5</sub>, dalam asas sepuluh.', ['3', '15', '75', '375'], 'C', '3 × 5<sup>2</sup> = 75'),
  T4O('k1-05', 3, 'R', 'Antara berikut, yang manakah suatu pernyataan?', ['Selesaikan 2x + 1 = 5.', 'x + 3', '7 ialah nombor perdana.', 'Adakah 9 nombor ganjil?'], 'C', 'Pernyataan ialah ayat yang boleh ditentukan benar atau palsu.'),
  T4O('k1-06', 3, 'S', 'Apakah akas bagi implikasi “Jika x = 3, maka x<sup>2</sup> = 9”?', ['Jika x<sup>2</sup> = 9, maka x = 3', 'Jika x ≠ 3, maka x<sup>2</sup> ≠ 9', 'Jika x<sup>2</sup> ≠ 9, maka x ≠ 3', 'x = 3 jika dan hanya jika x<sup>2</sup> = 9'], 'A', 'Akas: tukar antejadian dengan akibat.'),
  T4O('k1-07', 4, 'R', 'Diberi P = {1, 2, 3, 4, 5} dan Q = {2, 4, 6}. Cari P ∩ Q.', ['{2, 4}', '{1, 2, 3, 4, 5, 6}', '{6}', '{1, 3, 5}'], 'A', 'Unsur sepunya.'),
  T4O('k1-08', 4, 'S', 'Diberi ξ = {x : 1 ≤ x ≤ 10, x ialah integer} dan A = {x : x ialah gandaan 3}. Cari n(A′).', ['3', '6', '7', '10'], 'C', 'A = {3, 6, 9}; n(A′) = 10 − 3 = 7'),
  T4O('k1-09', 5, 'S', 'Suatu graf mudah mempunyai 5 bucu dengan darjah 2, 3, 3, 2 dan 2. Berapakah bilangan tepi graf itu?', ['5', '6', '10', '12'], 'B', 'Hasil tambah darjah = 12 = 2 × bilangan tepi'),
  T4O('k1-10', 5, 'R', 'Hasil tambah darjah semua bucu dalam suatu graf ialah 18. Berapakah bilangan tepi graf itu?', ['6', '9', '18', '36'], 'B', '18 ÷ 2 = 9'),
  T4O('k1-11', 6, 'R', 'Titik manakah yang memuaskan ketaksamaan y &gt; 2x + 1?', ['(0, 2)', '(1, 3)', '(2, 4)', '(−1, −2)'], 'A', '2 &gt; 2(0) + 1'),
  T4O('k1-12', 6, 'T', 'Encik Ali membeli x kg ayam dan y kg ikan. Jisim ikan sekurang-kurangnya dua kali jisim ayam. Ketaksamaan yang mewakili situasi ini ialah', ['y ≥ 2x', 'y ≤ 2x', 'x ≥ 2y', 'y &gt; 2x'], 'A', '“sekurang-kurangnya” → ≥'),
  T4O('k1-13', 7, 'R', 'Sebuah kereta bergerak sejauh 150 km dalam masa 2 jam 30 minit. Hitung laju purata kereta itu.', ['50 km/j', '60 km/j', '65 km/j', '75 km/j'], 'B', '150 ÷ 2.5 = 60'),
  T4O('k1-14', 7, 'T', 'Laju suatu zarah bertambah secara seragam daripada 0 m/s kepada 20 m/s dalam masa 5 saat. Hitung jarak yang dilalui dalam tempoh itu.', ['25 m', '50 m', '100 m', '4 m'], 'B', 'Luas di bawah graf laju-masa = FR(1|2) × 5 × 20 = 50'),
  T4O('k1-15', 8, 'R', 'Cari julat bagi data 12, 7, 15, 9, 20, 11.', ['8', '11', '13', '20'], 'C', '20 − 7 = 13'),
  T4O('k1-16', 8, 'T', 'Hitung varians bagi set data 2, 4, 6, 8.', ['2.24', '4', '5', '20'], 'C', 'Min = 5; (9 + 1 + 1 + 9) ÷ 4 = 5'),
  T4O('k1-17', 9, 'S', 'Sebiji dadu adil dan sekeping syiling dilambung serentak. Cari kebarangkalian mendapat nombor genap dan kepala.', ['FR(1|2)', 'FR(1|4)', 'FR(1|6)', 'FR(1|12)'], 'B', 'FR(1|2) × FR(1|2) = FR(1|4)'),
  T4O('k1-18', 9, 'R', 'A dan B ialah dua peristiwa saling eksklusif dengan P(A) = 0.3 dan P(B) = 0.5. Cari P(A atau B).', ['0.15', '0.2', '0.65', '0.8'], 'D', '0.3 + 0.5 = 0.8'),
  T4O('k1-19', 10, 'R', 'Antara berikut, yang manakah matlamat kewangan jangka pendek?', ['Membeli rumah dalam masa 10 tahun', 'Menyimpan RM500 untuk membeli telefon dalam masa 3 bulan', 'Menyimpan untuk persaraan', 'Melunaskan pinjaman pendidikan dalam masa 15 tahun'], 'B', 'Jangka pendek: kurang daripada setahun.'),
  T4O('k1-20', 10, 'T', 'Pendapatan bulanan Aina ialah RM3 200. Dia menyimpan 10% daripada pendapatannya dan perbelanjaan tetapnya ialah RM1 800. Berapakah baki untuk perbelanjaan tidak tetap?', ['RM1 080', 'RM1 120', 'RM1 400', 'RM1 720'], 'A', '3 200 − 320 − 1 800 = 1 080'),

  /* ---------- Kertas 2 · Bahagian A (X) ---------- */
  T4S('k2a-01', 'X', 1, '', [
    ['(a)', 'Nyatakan persamaan paksi simetri bagi graf fungsi f(x) = x<sup>2</sup> − 6x + 5.', 1, 'R', 'x = 3'],
    ['(b)', 'Selesaikan persamaan kuadratik 2x<sup>2</sup> − 7x + 3 = 0.', 3, 'S', '(2x − 1)(x − 3) = 0 → x = FR(1|2), x = 3']]),
  T4S('k2a-02', 'X', 2, '', [
    ['(a)', 'Tukarkan 47<sub>10</sub> kepada nombor dalam asas lapan.', 2, 'R', '47 = 5 × 8 + 7 → 57<sub>8</sub>'],
    ['(b)', 'Hitung 1011<sub>2</sub> + 110<sub>2</sub>. Beri jawapan dalam asas dua.', 2, 'R', '11 + 6 = 17 = 10001<sub>2</sub>']]),
  T4S('k2a-03', 'X', 3, '', [
    ['(a)', 'Tentukan sama ada pernyataan berikut benar atau palsu:<br>“Semua nombor perdana ialah nombor ganjil.”', 1, 'R', 'Palsu (2 ialah nombor perdana genap)'],
    ['(b)', 'Lengkapkan hujah berikut.<br>Premis 1: Jika sebuah poligon ialah heksagon, maka poligon itu mempunyai 6 sisi.<br>Premis 2: Poligon P ialah heksagon.<br>Kesimpulan: ______________', 1, 'R', 'Poligon P mempunyai 6 sisi.'],
    ['(c)', 'Diberi 2 = 3(1) − 1, 5 = 3(2) − 1, 8 = 3(3) − 1, 11 = 3(4) − 1, …<br>Buat satu kesimpulan umum secara aruhan bagi jujukan 2, 5, 8, 11, …', 2, 'S', '3n − 1, n = 1, 2, 3, 4, …']]),
  T4S('k2a-04', 'X', 4, 'Diberi set semesta ξ = {x : 1 ≤ x ≤ 12, x ialah integer},<br>A = {x : x ialah faktor bagi 12} dan B = {x : x ialah nombor genap}.', [
    ['(a)', 'Senaraikan semua unsur bagi A ∩ B.', 2, 'R', 'A = {1, 2, 3, 4, 6, 12}, B = {2, 4, 6, 8, 10, 12}; A ∩ B = {2, 4, 6, 12}'],
    ['(b)', 'Cari n(A ∪ B)′.', 2, 'R', 'A ∪ B = {1, 2, 3, 4, 6, 8, 10, 12}; n(A ∪ B)′ = 12 − 8 = 4']]),
  T4S('k2a-05', 'X', 5, 'Suatu graf mudah G mempunyai set bucu V = {P, Q, R, S} dan set tepi E = {(P, Q), (P, R), (Q, R), (R, S)}.', [
    ['(a)', 'Nyatakan darjah bucu R.', 1, 'R', '3'],
    ['(b)', 'Hitung hasil tambah darjah semua bucu dalam graf G.', 1, 'R', '2 × 4 = 8'],
    ['(c)', 'Satu tepi (P, S) ditambah kepada graf G. Nyatakan hasil tambah darjah yang baharu dan beri satu sebab.', 2, 'S', '10; setiap tepi menambah 2 kepada hasil tambah darjah']]),
  T4S('k2a-06', 'X', 6, 'Sebuah kedai menjual x beg jenis A dan y beg jenis B dalam sehari.', [
    ['(a)', 'Tulis satu ketaksamaan linear bagi syarat: jumlah beg yang dijual tidak melebihi 50.', 1, 'R', 'x + y ≤ 50'],
    ['(b)', 'Tulis satu ketaksamaan linear bagi syarat: bilangan beg jenis A sekurang-kurangnya 10 lebih daripada bilangan beg jenis B.', 1, 'S', 'x − y ≥ 10'],
    ['(c)', 'Tentukan sama ada 30 beg jenis A dan 15 beg jenis B memenuhi kedua-dua syarat itu.', 2, 'R', '30 + 15 = 45 ≤ 50; 30 − 15 = 15 ≥ 10; ya, memenuhi']]),
  T4S('k2a-07', 'X', 7, 'Sebuah bas bergerak dari bandar P ke bandar Q yang berjarak 120 km dengan laju purata 80 km/j. Bas itu berhenti selama 30 minit di Q, kemudian bergerak sejauh 60 km ke bandar R dalam masa 1 jam.', [
    ['(a)', 'Hitung masa perjalanan, dalam jam, dari P ke Q.', 1, 'R', '120 ÷ 80 = 1.5 jam'],
    ['(b)', 'Hitung laju purata, dalam km/j, bagi keseluruhan perjalanan dari P ke R.', 3, 'S', '(120 + 60) ÷ (1.5 + 0.5 + 1) = 180 ÷ 3 = 60 km/j']]),
  T4S('k2a-08', 'X', 8, 'Data berikut ialah jisim, dalam kg, bagi 8 orang murid.<br>45, 52, 48, 50, 55, 47, 53, 50', [
    ['(a)', 'Cari median.', 2, 'R', '45, 47, 48, 50, 50, 52, 53, 55; median = 50'],
    ['(b)', 'Cari julat antara kuartil.', 2, 'S', 'Q<sub>1</sub> = 47.5, Q<sub>3</sub> = 52.5; julat antara kuartil = 5']]),
  T4S('k2a-09', 'X', 9, 'Sebuah kotak mengandungi 4 biji bola merah dan 6 biji bola biru. Dua biji bola dikeluarkan secara rawak satu demi satu tanpa dikembalikan.', [
    ['(a)', 'Hitung kebarangkalian kedua-dua bola itu berwarna merah.', 2, 'S', 'FR(4|10) × FR(3|9) = FR(2|15)'],
    ['(b)', 'Hitung kebarangkalian sekurang-kurangnya sebiji bola berwarna biru.', 2, 'T', '1 − FR(2|15) = FR(13|15)']]),
  T4S('k2a-10', 'X', 10, 'Pendapatan bersih bulanan Encik Hafiz ialah RM4 500. Perbelanjaan tetapnya RM2 300 dan perbelanjaan tidak tetapnya RM1 500 sebulan.', [
    ['(a)', 'Hitung aliran tunai bulanan Encik Hafiz.', 2, 'R', '4 500 − 2 300 − 1 500 = RM700 (aliran tunai positif)'],
    ['(b)', 'Encik Hafiz mahu mengumpul RM12 000 untuk wang pendahuluan sebuah kereta dalam masa 2 tahun. Adakah matlamat ini boleh dicapai jika dia menyimpan semua aliran tunai itu? Tunjukkan pengiraan anda.', 2, 'T', '700 × 24 = RM16 800 ≥ RM12 000; boleh dicapai']]),

  /* ---------- Kertas 2 · Bahagian B (Y) ---------- */
  T4S('k2b-01', 'Y', 1, 'Sebidang tanah berbentuk segi empat tepat mempunyai panjang (x + 5) m dan lebar x m. Luas tanah itu ialah 84 m<sup>2</sup>.', [
    ['(a)', 'Bentukkan satu persamaan kuadratik dalam sebutan x, dalam bentuk am.', 2, 'R', 'x(x + 5) = 84 → x<sup>2</sup> + 5x − 84 = 0'],
    ['(b)', 'Hitung panjang, dalam m, tanah itu.', 3, 'S', '(x + 12)(x − 7) = 0 → x = 7; panjang = 12 m'],
    ['(c)', 'Pagar dipasang di sekeliling tanah itu kecuali pada satu sisi lebar. Kos pagar ialah RM25 semeter. Hitung kos pagar itu.', 4, 'S', '2(12) + 7 = 31 m; 31 × 25 = RM775']]),
  T4S('k2b-02', 'Y', [4, 9], 'Seramai 40 orang murid ditinjau. 22 orang menyertai bola sepak, 18 orang menyertai badminton dan 7 orang menyertai kedua-dua permainan itu.', [
    ['(a)', 'Hitung bilangan murid yang menyertai sekurang-kurangnya satu permainan.', 2, 'R', '22 + 18 − 7 = 33'],
    ['(b)', 'Hitung bilangan murid yang tidak menyertai mana-mana permainan.', 2, 'R', '40 − 33 = 7'],
    ['(c)', 'Hitung bilangan murid yang menyertai bola sepak sahaja.', 2, 'R', '22 − 7 = 15'],
    ['(d)', 'Seorang murid dipilih secara rawak daripada murid yang menyertai sekurang-kurangnya satu permainan. Cari kebarangkalian murid itu menyertai badminton sahaja.', 3, 'T', '18 − 7 = 11; FR(11|33) = FR(1|3)']]),
  T4S('k2b-03', 'Y', 7, 'Suatu zarah bergerak dari keadaan pegun. Lajunya bertambah secara seragam kepada 12 m/s dalam 4 saat pertama, kemudian bergerak dengan laju seragam sehingga saat ke-10, dan akhirnya lajunya berkurang secara seragam sehingga berhenti pada saat ke-16.', [
    ['(a)', 'Nyatakan tempoh masa, dalam saat, zarah itu bergerak dengan laju seragam.', 1, 'R', '10 − 4 = 6 s'],
    ['(b)', 'Hitung kadar perubahan laju, dalam m/s<sup>2</sup>, dalam 4 saat pertama.', 2, 'R', '12 ÷ 4 = 3 m/s<sup>2</sup>'],
    ['(c)', 'Hitung jumlah jarak, dalam m, yang dilalui oleh zarah itu.', 3, 'S', 'FR(1|2)(4)(12) + 6(12) + FR(1|2)(6)(12) = 24 + 72 + 36 = 132 m'],
    ['(d)', 'Hitung laju purata, dalam m/s, zarah itu bagi keseluruhan 16 saat.', 2, 'T', '132 ÷ 16 = 8.25 m/s']]),
  T4S('k2b-04', 'Y', 8, 'Markah kuiz bagi dua kumpulan murid adalah seperti berikut.<br>Kumpulan P: 6, 8, 7, 9, 10<br>Kumpulan Q: 4, 10, 8, 6, 12', [
    ['(a)', 'Hitung min markah bagi setiap kumpulan.', 2, 'R', 'P: 40 ÷ 5 = 8; Q: 40 ÷ 5 = 8'],
    ['(b)', 'Hitung sisihan piawai bagi Kumpulan P.', 3, 'S', 'Varians = (4 + 0 + 1 + 1 + 4) ÷ 5 = 2; σ = √2 = 1.414'],
    ['(c)', 'Sisihan piawai bagi Kumpulan Q ialah 2.828. Kumpulan manakah lebih konsisten? Beri satu sebab.', 4, 'T', 'Kumpulan P, kerana sisihan piawainya lebih kecil (min sama)']]),
  T4S('k2b-05', 'Y', 10, 'Pendapatan bulanan Puan Liza ialah RM5 200. Perbelanjaan tetapnya ialah sewa rumah RM1 200, ansuran kereta RM650 dan premium insurans RM150. Perbelanjaan tidak tetapnya ialah RM2 100 sebulan.', [
    ['(a)', 'Hitung jumlah perbelanjaan tetap Puan Liza.', 1, 'R', 'RM2 000'],
    ['(b)', 'Hitung aliran tunai bulanan Puan Liza.', 2, 'R', '5 200 − 2 000 − 2 100 = RM1 100'],
    ['(c)', 'Puan Liza menyimpan 10% daripada pendapatannya setiap bulan dan menggunakan baki aliran tunai untuk melunaskan hutang kad kredit sebanyak RM4 200. Hitung bilangan bulan yang diperlukan untuk melunaskan hutang itu. (Abaikan faedah.)', 3, 'S', 'Simpanan RM520; baki 1 100 − 520 = RM580; 4 200 ÷ 580 = 7.24 → 8 bulan'],
    ['(d)', 'Cadangkan satu cara Puan Liza boleh memendekkan tempoh itu. Tunjukkan kesannya dengan pengiraan.', 4, 'T', 'Contoh: kurangkan perbelanjaan tidak tetap RM300 → RM880 sebulan; 4 200 ÷ 880 = 4.77 → 5 bulan (terima jawapan munasabah)']]),

  /* ---------- Kertas 2 · Bahagian C (Z), jawab satu ---------- */
  T4S('k2c-01', 'Z', [6, 1], 'Sebuah kilang membuat x buah kerusi dan y buah meja seminggu berdasarkan kekangan berikut:<br>I. Jumlah kerusi dan meja tidak melebihi 100.<br>II. Bilangan kerusi sekurang-kurangnya dua kali bilangan meja.<br>III. Bilangan meja sekurang-kurangnya 20.', [
    ['(a)', 'Tulis tiga ketaksamaan linear selain x ≥ 0 dan y ≥ 0 yang memenuhi kekangan di atas.', 3, 'R', 'x + y ≤ 100; x ≥ 2y; y ≥ 20'],
    ['(b)', 'Tentukan sama ada kilang itu boleh membuat 55 buah kerusi dan 25 buah meja dalam seminggu. Tunjukkan kerja anda.', 3, 'S', '80 ≤ 100; 55 ≥ 50; 25 ≥ 20; boleh'],
    ['(c)', 'Keuntungan ialah RM30 bagi sebuah kerusi dan RM50 bagi sebuah meja. Jika kilang itu membuat 30 buah meja, cari bilangan maksimum kerusi yang boleh dibuat dan hitung keuntungan maksimum.', 4, 'T', '60 ≤ x ≤ 70 → x = 70; 70(30) + 30(50) = RM3 600'],
    ['(d)', 'Luas lantai, A m<sup>2</sup>, yang diperlukan dimodelkan oleh A = x<sup>2</sup> − 10x, dengan keadaan x &gt; 10.<br>(i) Bentukkan persamaan kuadratik dalam bentuk am apabila A = 600.<br>(ii) Seterusnya, cari nilai x.', 5, 'S', '(i) x<sup>2</sup> − 10x − 600 = 0 [2]<br>(ii) (x − 30)(x + 20) = 0 → x = 30 [3]']]),
  T4S('k2c-02', 'Z', [9, 8], 'Dua biji dadu adil dilambung serentak.', [
    ['(a)', 'Senaraikan kesudahan yang hasil tambah nombornya ialah 9.', 2, 'R', '(3, 6), (4, 5), (5, 4), (6, 3)'],
    ['(b)', 'Hitung kebarangkalian hasil tambah nombornya ialah 9.', 2, 'R', 'FR(4|36) = FR(1|9)'],
    ['(c)', 'Hitung kebarangkalian hasil tambah nombornya ialah 9 atau kedua-dua nombor adalah sama.', 3, 'S', 'FR(4|36) + FR(6|36) = FR(10|36) = FR(5|18)'],
    ['(d)', 'Dalam satu permainan, dua dadu itu dilambung dua kali. Pemain menang jika hasil tambah 9 diperoleh dalam kedua-dua lambungan. Hitung kebarangkalian pemain menang.', 3, 'T', 'FR(1|9) × FR(1|9) = FR(1|81)'],
    ['(e)', 'Skor bagi 6 orang pemain ialah 12, 15, 9, 18, 15, 21.<br>(i) Hitung min dan sisihan piawai skor itu.<br>(ii) Setiap skor ditambah 5 markah bonus. Nyatakan min dan sisihan piawai yang baharu.', 5, 'T', '(i) Min = 15; varians = 90 ÷ 6 = 15; σ = 3.873 [3]<br>(ii) Min = 20; σ = 3.873 (tidak berubah) [2]']])
];

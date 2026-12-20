'use strict';
/* =================== BANK SOALAN · TINGKATAN 2 · SET 22 (format UASA, Bahagian C) ===================
   Set 22 (20 Dis 2026). Diolah semula berdasarkan gaya soalan topik asas dalam percubaan SPM 2023
   (modul topikal Asas: Bulatan, Perimeter-Luas-Isipadu, Graf Fungsi, Garis Lurus). Dimuat selepas t2.js. */

BS_T2.push(
  { id: 'T2S22-C01', bhg: 'C', bab: 6, babs: [6, 5], kbat: true, parts: [
    { l: '(a)', m: 3, aras: 'T', kon: 'Mengaplikasi', q: 'Sebuah kotak berbentuk bulat dengan diameter 28 cm memuatkan 7 biji kek cawan yang sama saiz. Enam biji kek cawan disusun mengelilingi sebiji kek cawan di tengah, dan diameter kotak itu sama dengan tiga kali diameter sebiji kek cawan. Hitung luas, dalam cm², kawasan dasar kotak yang tidak ditutupi oleh kek cawan. (Guna π = FR(22|7))', qe: 'A round box with a diameter of 28 cm holds 7 cupcakes of the same size. Six cupcakes are arranged around one cupcake in the middle, and the diameter of the box is three times the diameter of a cupcake. Calculate the area, in cm², of the base of the box not covered by the cupcakes. (Use π = FR(22|7))',
      sk: 'Luas kotak = FR(22|7) × 14² = 616 <b>K1</b><br>7 × FR(22|7) × (FR(14|3))² = 479.11 <b>K1</b><br>136.89 cm² <b>N1</b>' },
    { l: '(b)', m: 4, aras: 'T', kon: 'Menganalisis', q: 'Sebuah silinder tegak J mempunyai isi padu 3 080 cm³ dan tinggi 20 cm. Sebuah silinder K dikeluarkan daripada J. Jejari dan tinggi silinder K adalah separuh daripada jejari dan tinggi silinder J. Hitung peratus isi padu baki pepejal itu. (Guna π = FR(22|7))', qe: 'An upright cylinder J has a volume of 3 080 cm³ and a height of 20 cm. A cylinder K is removed from J. The radius and height of cylinder K are half of the radius and height of cylinder J. Calculate the percentage of the volume of the remaining solid. (Use π = FR(22|7))',
      sk: 'FR(22|7) × <i>j</i>² × 20 = 3 080 → <i>j</i> = 7 <b>K1 N1</b><br>Isi padu K = FR(22|7) × 3.5² × 10 = 385 <b>K1</b><br>FR(3 080 − 385|3 080) × 100 = 87.5% <b>N1</b>' },
    { l: '(c)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Sebuah sektor bulatan berpusat O mempunyai jejari 14 cm dan sudut pada pusat 60°. Hitung panjang lengkok sektor itu. (Guna π = FR(22|7))', qe: 'A sector of a circle with centre O has a radius of 14 cm and an angle at the centre of 60°. Calculate the arc length of the sector. (Use π = FR(22|7))',
      sk: 'FR(60|360) <b>K1</b><br>FR(60|360) × 2 × FR(22|7) × 14 <b>K1</b><br>14.67 cm <b>N1</b>' }] },
  { id: 'T2S22-C02', bhg: 'C', bab: 8, kbat: true, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Jadual menunjukkan nilai-nilai <i>x</i> dan <i>y</i> bagi fungsi <i>y</i> = <i>x</i>² − 4<i>x</i> + 1.<br><i>x</i>: −1, 0, 1, 2, 3, 4, 5<br><i>y</i>: 6, 1, <i>p</i>, −3, −2, <i>q</i>, 6<br>Hitung nilai <i>p</i> dan nilai <i>q</i>.', qe: 'The table shows the values of <i>x</i> and <i>y</i> for the function <i>y</i> = <i>x</i>² − 4<i>x</i> + 1.<br><i>x</i>: −1, 0, 1, 2, 3, 4, 5<br><i>y</i>: 6, 1, <i>p</i>, −3, −2, <i>q</i>, 6<br>Calculate the value of <i>p</i> and the value of <i>q</i>.',
      sk: '<i>p</i> = −2 <b>P1</b><br><i>q</i> = 1 <b>P1</b>' },
    { l: '(b)', m: 4, aras: 'S', kon: 'Mengaplikasi', q: 'Dengan menggunakan skala 2 cm kepada 1 unit pada paksi-<i>x</i> dan 2 cm kepada 1 unit pada paksi-<i>y</i>, lukis graf <i>y</i> = <i>x</i>² − 4<i>x</i> + 1 bagi −1 ≤ <i>x</i> ≤ 5.', qe: 'Using a scale of 2 cm to 1 unit on the <i>x</i>-axis and 2 cm to 1 unit on the <i>y</i>-axis, draw the graph of <i>y</i> = <i>x</i>² − 4<i>x</i> + 1 for −1 ≤ <i>x</i> ≤ 5.', ruang: 110,
      sk: 'Paksi dengan skala seragam <b>P1</b><br>Semua 7 titik diplot betul <b>K2</b> (5 atau 6 titik betul, beri <b>K1</b>)<br>Lengkung licin <b>N1</b>' },
    { l: '(c)', m: 4, aras: 'T', kon: 'Menganalisis', q: 'Daripada graf, cari<br>(i) nilai <i>y</i> apabila <i>x</i> = 2.5,<br>(ii) nilai-nilai <i>x</i> apabila <i>y</i> = 3.', qe: 'From the graph, find<br>(i) the value of <i>y</i> when <i>x</i> = 2.5,<br>(ii) the values of <i>x</i> when <i>y</i> = 3.',
      sk: '(i) −2.75 (terima −2.9 hingga −2.6) <b>P2</b><br>(ii) −0.45 dan 4.45 (terima −0.6 hingga −0.3 dan 4.3 hingga 4.6) <b>P2</b>' }] },
  { id: 'T2S22-C03', bhg: 'C', bab: 10, babs: [10, 9], kbat: true, parts: [
    { l: '(a)', m: 2, aras: 'R', kon: 'Mengaplikasi', q: 'Hitung kecerunan garis lurus yang melalui titik (2, 3) dan (6, 11).', qe: 'Calculate the gradient of the straight line passing through points (2, 3) and (6, 11).',
      sk: 'FR(11 − 3|6 − 2) <b>K1</b><br>2 <b>N1</b>' },
    { l: '(b)', m: 2, aras: 'S', kon: 'Mengaplikasi', q: 'Sebuah tanjakan kerusi roda naik setinggi 1.2 m bagi jarak mengufuk 4.8 m. Hitung kecerunan tanjakan itu.', qe: 'A wheelchair ramp rises 1.2 m over a horizontal distance of 4.8 m. Calculate the gradient of the ramp.',
      sk: 'FR(1.2|4.8) <b>K1</b><br>0.25 <b>N1</b>' },
    { l: '(c)', m: 3, aras: 'S', kon: 'Mengaplikasi', q: 'Encik Halim memandu sejauh 150 km pada laju purata 60 km/j, kemudian 120 km lagi pada laju purata 80 km/j. Hitung laju purata, dalam km/j, bagi keseluruhan perjalanan.', qe: 'Encik Halim drives 150 km at an average speed of 60 km/h, then another 120 km at an average speed of 80 km/h. Calculate the average speed, in km/h, for the whole journey.',
      sk: 'Masa = FR(150|60) + FR(120|80) = 4 jam <b>K1</b><br>FR(270|4) <b>K1</b><br>67.5 km/j <b>N1</b>' },
    { l: '(d)', m: 3, aras: 'T', kon: 'Mengaplikasi', q: 'Laju sebuah kereta bertambah daripada 36 km/j kepada 90 km/j dalam masa 5 saat. Hitung pecutan kereta itu, dalam m/s².', qe: 'The speed of a car increases from 36 km/h to 90 km/h in 5 seconds. Calculate the acceleration of the car, in m/s².',
      sk: '36 km/j = 10 m/s dan 90 km/j = 25 m/s <b>K1</b><br>FR(25 − 10|5) <b>K1</b><br>3 m/s² <b>N1</b>' }] }
);

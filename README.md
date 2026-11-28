# Bank Soalan Matematik

Bank soalan Matematik KSSM Tingkatan 1–3 (format UASA) untuk guru. Dipindah dari TerokaMath pada 28 Nov 2026.

- Laman statik (GitHub Pages), tiada login, kertas disimpan dalam pelayar guru (localStorage `terokamath-bank`).
- `index.html` memuat semua set soalan (`t1*.js`, `t2*.js`, `t3.js`) dan `bank.js`.
- Laluan: `#/` laman pilih tingkatan, `#/t/1`–`#/t/3` senarai soalan, `#/kertas` susun dan cetak.
- Set baharu: tambah fail `tNsM.js`, daftar dalam `index.html` dan `FILES` dalam `sw.js`, naikkan `CACHE` dalam `sw.js`.
- Soalan diolah semula (nombor, konteks dan pilihan baharu). Buku penerbit dijadikan rujukan gaya sahaja.

# Chess Coach — baca dulu

Aplikasi belajar catur **offline, satu file**: buka `index.html` dengan Chrome/Edge (klik dua kali). Tidak perlu internet atau instalasi.

## Isi
- **Play** — lawan bot dengan level ≈600 sampai ≈2200 Elo. Level rendah sengaja membuat kesalahan "manusiawi" (menggantung bidak, melewatkan taktik). Ada Hint & Takeback (bisa dimatikan).
- **Review (Coach)** — setelah game selesai, setiap langkah dianalisis engine: akurasi, blunder/mistake/inaccuracy, langkah terbaik + alasannya, grafik evaluasi, dan "What to work on" yang menautkan ke pelajaran yang relevan.
- **Openings** — 13 pembukaan (Putih & Hitam) dengan ide, rencana, jebakan, catatan per langkah, mode latihan hafalan, dan tombol "Play it vs bot".
- **Middlegame** — pelajaran prinsip: blunder check, taktik, pola mat, keamanan raja, aktivitas bidak, struktur pion, membuat rencana, kapan menukar, dasar endgame.
- **Puzzles** — taktik bawaan + **My mistakes**: setiap mistake/blunder dari game Anda otomatis jadi puzzle latihan.
- **History** — riwayat game, statistik per level, ekspor/impor backup (.json) dan PGN.

## Catatan
- Data tersimpan di browser (localStorage) per perangkat. Gunakan **History → Export backup** untuk memindahkan/menyimpan.
- Angka Elo bot adalah perkiraan, bukan rating resmi.
- Konten (pembukaan, pelajaran, puzzle) ada di bagian `LEARNING CONTENT` di dalam `index.html` dan bisa diedit; komentar ditulis dalam `{kurung kurawal}` setelah langkah.

## Versi online / di HP
Live di **https://mapleapple03.github.io/chess-coach/** — buka di Chrome HP lalu pilih **Install app / Add to Home Screen**. Setelah dibuka sekali, aplikasi jalan tanpa internet.
Setiap kali `index.html` diubah, naikkan `CACHE` di `sw.js` (mis. `chess-coach-v2`) lalu commit & push agar HP mengambil versi baru.

# Latihan Soal SD–SMP

Kumpulan latihan interaktif untuk membantu siswa belajar mandiri. Pilih jenjang, buka paket yang tersedia, jawab soal, lalu lihat nilai dan pembahasannya. Situs dapat dijalankan langsung di browser tanpa proses build atau dependensi eksternal.

## Menjalankan proyek

1. Unduh atau klon repositori.
2. Buka `index.html` di browser.
3. Pilih jenjang dan paket latihan.

Halaman latihan dapat dibuka langsung dari browser, termasuk melalui `file://`. Koneksi internet tidak diperlukan untuk mengerjakan soal; tautan referensi pada tiap paket akan membuka sumber terkait jika diklik.

## Fitur

- Pilihan jenjang SD kelas 1–6, SMP kelas 7–9, dan persiapan masuk SMA.
- Kartu paket latihan ditampilkan berdasarkan jenjang yang dipilih.
- Penghitung waktu, validasi jawaban, penilaian, pembahasan, dan opsi mengulang latihan.
- Tema terang/gelap serta catatan nilai latihan di halaman utama.
- Tampilan responsif untuk komputer dan perangkat seluler.
- Paket soal pilihan ganda dan paket yang menggabungkan pilihan ganda, isian, serta uraian.

## Paket yang tersedia

| Jenjang | Paket | Jumlah soal |
| --- | --- | ---: |
| SD Kelas 2 | Matematika — UAS Semester 1 | 25 |
| SD Kelas 2 | Matematika — UAS Semester 2 | 25 |
| SD Kelas 5 | Matematika — UAS Semester 1 | 100 |
| SD Kelas 5 | Matematika — UAS Semester 1 Paket 2 | 40 |
| Persiapan masuk SMA | Latihan 01 | 60 |
| Persiapan masuk SMA | Latihan 02 — Numerasi & Logika | 45 |

Katalog juga mencantumkan mata pelajaran Bahasa Indonesia, IPA, IPS, dan Bahasa Inggris sebagai kategori untuk pengembangan paket berikutnya.

## Struktur proyek

```text
.
├── index.html                 # Halaman utama
├── styles.css                 # Gaya halaman utama
├── app.js                     # Navigasi jenjang, tema, dan catatan belajar
├── questions.js               # Katalog jenjang dan paket latihan
├── assets/
│   ├── quiz.css               # Gaya bersama halaman latihan
│   └── quiz.js                # Engine umum untuk soal, penilaian, dan waktu
├── sd-2/                      # Paket Matematika kelas 2
├── sd-5/                      # Paket Matematika kelas 5
├── sma-masuk/                 # Paket persiapan masuk SMA
└── .cline/skills/soal-url/    # Panduan membuat paket latihan dari URL
```

Semua halaman latihan menggunakan gaya bersama di `assets/quiz.css`. Halaman latihan SD juga menggunakan engine bersama di `assets/quiz.js`; data soal berada pada masing-masing halaman dan informasi paket tersimpan di `questions.js`. Paket masuk SMA memakai JavaScript mandiri untuk kebutuhan tata letak dan format soalnya.

## Menambahkan paket latihan

1. Buat halaman HTML di folder jenjang yang sesuai.
2. Tambahkan kartu paket pada daftar `SUBJECTS` di `questions.js`. Gunakan `href` relatif, `level` yang sesuai, `subject`, dan `questionCount` yang sama dengan jumlah soal sebenarnya.
3. Gunakan `assets/quiz.css` dan `assets/quiz.js` untuk tampilan serta perilaku kuis bersama bila format halaman kompatibel.
4. Uji tautan, jumlah soal, jawaban, validasi, penilaian, pembahasan, penghitung waktu, dan tombol ulangi.

## Skill `soal-url`

Panduan `.cline/skills/soal-url/SKILL.md` menjelaskan cara membuat paket kuis orisinal dari materi publik. Skill tersebut meminta pembuat mengikuti jumlah soal yang dapat dipastikan dari sumber, membuat soal baru yang menguji konsep sejenis, mendaftarkan paket pada katalog, serta memeriksa jumlah dan kunci jawaban sebelum menyelesaikan tugas.

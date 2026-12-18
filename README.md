# Latihan Soal SD–SMP

Kumpulan latihan interaktif untuk membantu siswa belajar mandiri. Pilih jenjang, buka paket yang tersedia, jawab soal, lalu lihat nilai dan pembahasannya. Situs dapat dijalankan langsung di browser tanpa proses build atau dependensi eksternal.

## Menjalankan proyek

Akses situs langsung melalui Public URL: [https://dipfaith.github.io/soal/](https://dipfaith.github.io/soal/)

Halaman juga dapat dibuka langsung secara lokal melalui `index.html` (`file://`) tanpa proses build, server, atau koneksi internet untuk mengerjakan soal.

## Fitur

- Pilihan jenjang SD kelas 1–6, SMP kelas 7–9, dan persiapan masuk SMA.
- Kartu paket latihan ditampilkan berdasarkan jenjang yang dipilih.
- Penghitung waktu, validasi jawaban, penilaian, pembahasan, dan opsi mengulang latihan.
- Tema terang/gelap serta ringkasan latihan yang sudah diperiksa; riwayat tersimpan selama satu bulan.
- Tampilan responsif untuk komputer dan perangkat seluler.
- Paket soal pilihan ganda dan paket yang menggabungkan pilihan ganda, isian, serta uraian.

## Struktur proyek

Semua halaman latihan menggunakan gaya bersama di `assets/quiz.css`. Halaman latihan SD juga menggunakan engine bersama di `assets/quiz.js`; data soal berada pada masing-masing halaman dan informasi paket tersimpan di `questions.js`. Paket masuk SMA memakai JavaScript mandiri untuk kebutuhan tata letak dan format soalnya.

## Menambahkan paket latihan

Semua penambahan paket latihan **wajib** dilakukan melalui skill yang tersedia di folder `.cline/skills/` (bukan dibuat secara manual).

Pilih skill sesuai sumber materi yang digunakan, lalu berikan input yang diminta saat memanggil skill tersebut di asisten pengkodean:

### 1. Dari halaman web publik: `soal-url`

Panduan: [`.cline/skills/soal-url/SKILL.md`](.cline/skills/soal-url/SKILL.md)

Gunakan saat sumber berupa URL publik (`http`/`https`) yang berisi contoh soal atau materi ujian. Berikan input berikut:

1. **URL** halaman sumber.
2. **Level**: `sd-1`–`sd-6`, `smp-7`–`smp-9`, atau `masuk-sma`.
3. **Mata pelajaran**: misalnya `Matematika`, `Bahasa Indonesia`, `IPA`, `IPS`, atau `Bahasa Inggris`.
4. **Nama soal**: akhiran `-` diikuti 2 digit angka (contoh: `latihan-01`; otomatis ditambah `-01` atau dinaikkan jika sudah ada).
5. **Jumlah soal** *(opsional)*: default `10`; tentukan jumlah soal baru yang diinginkan.
6. **Tingkat kesulitan** *(opsional)*: `30`–`200` (default `100` = standar untuk jenjang dan kompetensi yang dipelajari; `200` = setara olimpiade internasional).

Contoh prompt:
> Gunakan skill `soal-url` untuk URL `https://contoh.id/latihan-pecahan`, level `sd-4`, mata pelajaran `Matematika`, nama soal `pecahan-01`, jumlah soal `10`, tingkat kesulitan `100`.

### 2. Dari file lampiran: `soal-file`

Panduan: [`.cline/skills/soal-file/SKILL.md`](.cline/skills/soal-file/SKILL.md)

Gunakan saat sumber berupa file lampiran langsung di percakapan (dokumen soal, modul, catatan, PDF, gambar, atau file teks/Markdown). Lampirkan file tersebut lalu berikan input berikut:

1. **Level**: `sd-1`–`sd-6`, `smp-7`–`smp-9`, atau `masuk-sma`.
2. **Mata pelajaran**: misalnya `Matematika`, `Bahasa Indonesia`, `IPA`, `IPS`, `Bahasa Inggris`, `Penalaran`, atau `Semua`.
3. **Nama soal**: akhiran `-` diikuti 2 digit angka (contoh: `latihan-01`).
4. **Jumlah soal** *(opsional)*: default `10`; berlaku untuk contoh soal maupun materi.
5. **Tingkat kesulitan** *(opsional)*: `30`–`200` (default `100`).

Contoh prompt:
> Gunakan skill `soal-file` dengan file terlampir untuk level `smp-7`, mata pelajaran `IPA`, nama soal `kalor-01`, tingkat kesulitan `110`, jumlah soal `15`.

Skill akan membuat soal baru berdasarkan tujuan pembelajaran, membagi paket secara merata jika lebih dari 30 soal per halaman, membuat file HTML dari `assets/template.html`, mendaftarkan paket ke `questions.js`, dan memeriksa akurasi serta kemiripan dengan sumber yang dapat diakses.

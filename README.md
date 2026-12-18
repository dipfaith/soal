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

Semua penambahan paket latihan **wajib** dilakukan melalui skill [`.cline/skills/buat-soal/SKILL.md`](.cline/skills/buat-soal/SKILL.md), bukan dibuat secara manual.

Skill gabungan menerima input:

1. **Level**: `sd-1`–`sd-6`, `smp-7`–`smp-9`, atau `masuk-sma`.
2. **Mata pelajaran**.
3. **Nama soal**.
4. **URL** *(opsional)*; jika ada, diprioritaskan untuk dibaca.
5. **Tingkat kesulitan** *(opsional)*: `30`–`200` (default `100`).
6. **Jumlah soal** *(opsional)*.

Jika URL tidak disediakan atau tidak memadai, skill membaca file/gambar yang dilampirkan. Jika URL berisi latihan soal, komposisi format dan topiknya dipertahankan secara orisinal; jika URL atau lampiran berisi materi pembelajaran, soal diprioritaskan berdasarkan probabilitas kemunculannya pada ujian akhir/nasional.

Contoh prompt:
> Gunakan skill `buat-soal` untuk level `smp-7`, mata pelajaran `IPA`, nama soal `kalor-01`, URL `https://contoh.id/materi-kalor`, tingkat kesulitan `110`, dan jumlah soal `15`.

Skill akan membuat soal baru berdasarkan tujuan pembelajaran, membagi paket secara merata jika lebih dari 30 soal per halaman, membuat file HTML dari `assets/template.html`, mendaftarkan paket ke `questions.js`, dan memeriksa akurasi serta kemiripan dengan sumber yang dapat diakses.

/* Bank Soal SD-SMP (Cross-platform plain JS global) */
(function (global) {
  'use strict';

  var SUBJECTS = [
    { id: 'ALL', name: 'Semua Mapel', icon: '🎯', description: 'Campuran semua mata pelajaran' },
    { id: 'matematika', name: 'Matematika', icon: '🧮', description: 'Berhitung, pecahan, aljabar & geometri' },
    { id: 'indonesia', name: 'Bahasa Indonesia', icon: '📖', description: 'Ejaan, kalimat, paragraf & sastra' },
    { id: 'ipa', name: 'IPA (Sains)', icon: '🔬', description: 'Makhluk hidup, energi, fisika & biologi' },
    { id: 'ips', name: 'IPS', icon: '🌍', description: 'Sejarah, geografi, ekonomi & masyarakat' },
    { id: 'inggris', name: 'Bahasa Inggris', icon: '🗣️', description: 'Vocabulary, grammar & reading' },
    {
      id: 'mamikos',
      name: 'Mamikos',
      icon: '🎓',
      description: 'Latihan persiapan seleksi masuk SMA',
      href: 'sma-masuk/latihan_01.html',
      level: 'masuk-sma',
      questionCount: 60
    },
    {
      id: 'matematika-uas1-1',
      name: 'Matematika — UAS Semester 1',
      icon: '🧮',
      description: '25 soal Matematika SD Kelas 2',
      subject: 'matematika',
      href: 'sd-2/matematika-uas1-1.html',
      level: 'sd-2',
      questionCount: 25
    },
    {
      id: 'matematika-uas2-1',
      name: 'Matematika — UAS Semester 2',
      icon: '🧮',
      description: '25 soal Matematika SD Kelas 2',
      subject: 'matematika',
      href: 'sd-2/matematika-uas2-1.html',
      level: 'sd-2',
      questionCount: 25
    },
    {
      id: 'matematika-sd5-uas1-1',
      name: 'Matematika — UAS Semester 1',
      icon: '🧮',
      description: '25 soal Matematika SD Kelas 5',
      subject: 'matematika',
      href: 'sd-5/matematika-uas1-1.html',
      level: 'sd-5',
      questionCount: 25
    }
  ];

  var QUESTIONS = [
    // ==================== MATEMATIKA SD ====================
    {
      id: 'mat-sd-1',
      level: 'SD',
      grade: 'Kelas 3–4 SD',
      subject: 'matematika',
      question: 'Hasil dari 245 + 378 - 163 adalah ....',
      options: ['450', '460', '470', '560'],
      answerIndex: 1,
      explanation: '245 + 378 = 623. Kemudian 623 - 163 = 460.'
    },
    {
      id: 'mat-sd-2',
      level: 'SD',
      grade: 'Kelas 4–5 SD',
      subject: 'matematika',
      question: 'KPK dari 12 dan 18 adalah ....',
      options: ['24', '30', '36', '72'],
      answerIndex: 2,
      explanation: 'Kelipatan 12: 12, 24, 36, ... Kelipatan 18: 18, 36, ... Jadi KPK dari 12 dan 18 adalah 36.'
    },
    {
      id: 'mat-sd-3',
      level: 'SD',
      grade: 'Kelas 5–6 SD',
      subject: 'matematika',
      question: 'Hasil dari 3/4 + 1/2 adalah ....',
      options: ['4/6', '1 1/4', '1 1/2', '1 3/4'],
      answerIndex: 1,
      explanation: '3/4 + 1/2 = 3/4 + 2/4 = 5/4 = 1 1/4.'
    },
    {
      id: 'mat-sd-4',
      level: 'SD',
      grade: 'Kelas 4–6 SD',
      subject: 'matematika',
      question: 'Sebuah persegi panjang memiliki panjang 15 cm dan lebar 8 cm. Luas persegi panjang tersebut adalah ....',
      options: ['46 cm²', '90 cm²', '120 cm²', '140 cm²'],
      answerIndex: 2,
      explanation: 'Luas persegi panjang = panjang × lebar = 15 × 8 = 120 cm².'
    },
    {
      id: 'mat-sd-5',
      level: 'SD',
      grade: 'Kelas 5–6 SD',
      subject: 'matematika',
      question: 'Sebuah mobil melaju dengan kecepatan rata-rata 60 km/jam selama 2,5 jam. Jarak yang ditempuh mobil tersebut adalah ....',
      options: ['120 km', '140 km', '150 km', '180 km'],
      answerIndex: 2,
      explanation: 'Jarak = kecepatan × waktu = 60 × 2,5 = 150 km.'
    },
    {
      id: 'mat-sd-6',
      level: 'SD',
      grade: 'Kelas 6 SD',
      subject: 'matematika',
      question: 'Bentuk desimal dari 3/5 adalah ....',
      options: ['0,3', '0,5', '0,6', '0,75'],
      answerIndex: 2,
      explanation: '3/5 = (3 × 2) / (5 × 2) = 6/10 = 0,6.'
    },

    // ==================== MATEMATIKA SMP ====================
    {
      id: 'mat-smp-1',
      level: 'SMP',
      grade: 'Kelas 7 SMP',
      subject: 'matematika',
      question: 'Hasil dari (-8) × 5 + 24 : (-4) adalah ....',
      options: ['-46', '-34', '34', '46'],
      answerIndex: 0,
      explanation: '(-8) × 5 = -40 dan 24 : (-4) = -6. Maka -40 + (-6) = -46.'
    },
    {
      id: 'mat-smp-2',
      level: 'SMP',
      grade: 'Kelas 7 SMP',
      subject: 'matematika',
      question: 'Jika 3x - 7 = 14, maka nilai x adalah ....',
      options: ['5', '6', '7', '9'],
      answerIndex: 2,
      explanation: '3x - 7 = 14 → 3x = 14 + 7 → 3x = 21 → x = 7.'
    },
    {
      id: 'mat-smp-3',
      level: 'SMP',
      grade: 'Kelas 8 SMP',
      subject: 'matematika',
      question: 'Sebuah segitiga siku-siku memiliki panjang sisi siku-siku 6 cm dan 8 cm. Panjang sisi miring (hipotenusa) segitiga tersebut adalah ....',
      options: ['10 cm', '12 cm', '14 cm', '15 cm'],
      answerIndex: 0,
      explanation: 'Dengan Teorema Pythagoras: c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.'
    },
    {
      id: 'mat-smp-4',
      level: 'SMP',
      grade: 'Kelas 8 SMP',
      subject: 'matematika',
      question: 'Gradien garis yang melalui titik A(2, 3) dan B(4, 9) adalah ....',
      options: ['2', '3', '4', '6'],
      answerIndex: 1,
      explanation: 'Gradien m = (y₂ - y₁) / (x₂ - x₁) = (9 - 3) / (4 - 2) = 6 / 2 = 3.'
    },
    {
      id: 'mat-smp-5',
      level: 'SMP',
      grade: 'Kelas 7 SMP',
      subject: 'matematika',
      question: 'Harga sebuah tas Rp200.000,00 mendapat diskon 25%. Harga tas yang harus dibayar adalah ....',
      options: ['Rp125.000,00', 'Rp150.000,00', 'Rp160.000,00', 'Rp175.000,00'],
      answerIndex: 1,
      explanation: 'Diskon = 25% × 200.000 = 50.000. Harga bayar = 200.000 - 50.000 = Rp150.000,00.'
    },
    {
      id: 'mat-smp-6',
      level: 'SMP',
      grade: 'Kelas 9 SMP',
      subject: 'matematika',
      question: 'Nilai dari 2³ × 2² adalah ....',
      options: ['16', '24', '32', '64'],
      answerIndex: 2,
      explanation: '2³ × 2² = 2^(3+2) = 2⁵ = 32.'
    },

    // ==================== BAHASA INDONESIA SD ====================
    {
      id: 'ind-sd-1',
      level: 'SD',
      grade: 'Kelas 3–4 SD',
      subject: 'indonesia',
      question: 'Sinonim dari kata "rajin" adalah ....',
      options: ['malas', 'giat', 'lambat', 'ceroboh'],
      answerIndex: 1,
      explanation: 'Sinonim adalah persamaan makna kata. Sinonim kata "rajin" adalah "giat" atau "tekun".'
    },
    {
      id: 'ind-sd-2',
      level: 'SD',
      grade: 'Kelas 4–5 SD',
      subject: 'indonesia',
      question: 'Penulisan kalimat dengan huruf kapital yang benar di bawah ini adalah ....',
      options: [
        'Ani pergi ke bandung bersama Ibu.',
        'ani pergi ke Bandung bersama ibu.',
        'Ani pergi ke Bandung bersama ibu.',
        'Ani Pergi ke Bandung bersama ibu.'
      ],
      answerIndex: 2,
      explanation: 'Huruf kapital dipakai di awal kalimat, nama orang (Ani), dan nama kota/tempat (Bandung).'
    },
    {
      id: 'ind-sd-3',
      level: 'SD',
      grade: 'Kelas 5–6 SD',
      subject: 'indonesia',
      question: 'Antonim dari kata "hemat" adalah ....',
      options: ['cermat', 'irit', 'boros', 'teliti'],
      answerIndex: 2,
      explanation: 'Antonim adalah lawan kata. Lawan kata "hemat" adalah "boros".'
    },
    {
      id: 'ind-sd-4',
      level: 'SD',
      grade: 'Kelas 5–6 SD',
      subject: 'indonesia',
      question: 'Kalimat utama yang terletak di awal paragraf disebut paragraf ....',
      options: ['deduktif', 'induktif', 'campuran', 'naratif'],
      answerIndex: 0,
      explanation: 'Paragraf deduktif memiliki kalimat utama di awal paragraf, lalu diikuti kalimat-kalimat penjelas.'
    },
    {
      id: 'ind-sd-5',
      level: 'SD',
      grade: 'Kelas 4–6 SD',
      subject: 'indonesia',
      question: 'Tanda baca yang tepat untuk mengakhiri kalimat tanya adalah ....',
      options: ['tanda titik (.)', 'tanda koma (,)', 'tanda seru (!)', 'tanda tanya (?)'],
      answerIndex: 3,
      explanation: 'Kalimat tanya selalu diakhiri dengan tanda tanya (?).'
    },

    // ==================== BAHASA INDONESIA SMP ====================
    {
      id: 'ind-smp-1',
      level: 'SMP',
      grade: 'Kelas 7 SMP',
      subject: 'indonesia',
      question: 'Manakah penulisan kata baku yang sesuai dengan KBBI?',
      options: ['apotik', 'nasehat', 'praktik', 'resiko'],
      answerIndex: 2,
      explanation: 'Bentuk baku sesuai KBBI adalah "praktik" (bukan praktek), "apotek", "nasihat", dan "risiko".'
    },
    {
      id: 'ind-smp-2',
      level: 'SMP',
      grade: 'Kelas 7–8 SMP',
      subject: 'indonesia',
      question: '"Angin malam berbisik lembut di telingaku." Majas yang digunakan pada kalimat tersebut adalah ....',
      options: ['hiperbola', 'personifikasi', 'metafora', 'simbolik'],
      answerIndex: 1,
      explanation: 'Majas personifikasi memberikan sifat manusia (seperti berbisik) kepada benda mati atau alam (angin).'
    },
    {
      id: 'ind-smp-3',
      level: 'SMP',
      grade: 'Kelas 8 SMP',
      subject: 'indonesia',
      question: 'Teks yang bertujuan membujuk atau memengaruhi pembaca agar melakukan sesuatu disebut teks ....',
      options: ['deskripsi', 'persuasi', 'eksplanasi', 'prosedur'],
      answerIndex: 1,
      explanation: 'Teks persuasi berisi ajakan atau bujukan agar pembaca mengikuti gagasan penulis.'
    },
    {
      id: 'ind-smp-4',
      level: 'SMP',
      grade: 'Kelas 8–9 SMP',
      subject: 'indonesia',
      question: 'Penggunaan kata depan "di" yang tepat terdapat pada kalimat ....',
      options: [
        'Buku itu di simpan di dalam tas.',
        'Adik bermain sepeda dihalaman rumah.',
        'Ibu membeli sayur di pasar pagi.',
        'Surat itu sudah di tulis kemarin.'
      ],
      answerIndex: 2,
      explanation: 'Kata depan "di" yang menunjukkan tempat ditulis terpisah ("di pasar"), sedangkan imbuhan "di-" ditulis serangkai ("disimpan", "ditulis").'
    },
    {
      id: 'ind-smp-5',
      level: 'SMP',
      grade: 'Kelas 9 SMP',
      subject: 'indonesia',
      question: 'Struktur teks laporan percobaan secara berurutan dimulai dari ....',
      options: [
        'Simpulan → Tujuan → Langkah kerja',
        'Tujuan → Alat dan bahan → Langkah kerja → Hasil → Simpulan',
        'Orientasi → Komplikasi → Resolusi',
        'Pernyataan umum → Deretan penjelas → Interpretasi'
      ],
      answerIndex: 1,
      explanation: 'Laporan percobaan diawali dengan tujuan, alat dan bahan, langkah kerja, hasil pengamatan, dan simpulan.'
    },

    // ==================== IPA SD ====================
    {
      id: 'ipa-sd-1',
      level: 'SD',
      grade: 'Kelas 4 SD',
      subject: 'ipa',
      question: 'Proses tumbuhan hijau membuat makanannya sendiri dengan bantuan cahaya matahari disebut ....',
      options: ['respirasi', 'fotosintesis', 'metamorfosis', 'adaptasi'],
      answerIndex: 1,
      explanation: 'Fotosintesis adalah proses pembuatan makanan oleh tumbuhan hijau menggunakan air, karbon dioksida, dan cahaya matahari.'
    },
    {
      id: 'ipa-sd-2',
      level: 'SD',
      grade: 'Kelas 4–5 SD',
      subject: 'ipa',
      question: 'Hewan berikut yang mengalami metamorfosis sempurna adalah ....',
      options: ['belalang', 'kecoak', 'kupu-kupu', 'jangkrik'],
      answerIndex: 2,
      explanation: 'Kupu-kupu mengalami metamorfosis sempurna: telur → ulat (larva) → kepompong (pupa) → kupu-kupu dewasa.'
    },
    {
      id: 'ipa-sd-3',
      level: 'SD',
      grade: 'Kelas 5 SD',
      subject: 'ipa',
      question: 'Organ tubuh manusia yang berfungsi memompa darah ke seluruh tubuh adalah ....',
      options: ['paru-paru', 'lambung', 'jantung', 'ginjal'],
      answerIndex: 2,
      explanation: 'Jantung bertugas memompa darah agar beredar membawa oksigen dan nutrisi ke seluruh tubuh.'
    },
    {
      id: 'ipa-sd-4',
      level: 'SD',
      grade: 'Kelas 6 SD',
      subject: 'ipa',
      question: 'Perubahan wujud benda dari gas menjadi cair disebut ....',
      options: ['menguap', 'mengembun', 'menyublim', 'membeku'],
      answerIndex: 1,
      explanation: 'Mengembun adalah perubahan wujud dari gas menjadi cair, misalnya titik air di daun pada pagi hari.'
    },
    {
      id: 'ipa-sd-5',
      level: 'SD',
      grade: 'Kelas 6 SD',
      subject: 'ipa',
      question: 'Planet yang paling dekat dengan Matahari dalam tata surya adalah ....',
      options: ['Venus', 'Mars', 'Merkurius', 'Bumi'],
      answerIndex: 2,
      explanation: 'Urutan planet dari yang terdekat dengan Matahari adalah Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.'
    },

    // ==================== IPA SMP ====================
    {
      id: 'ipa-smp-1',
      level: 'SMP',
      grade: 'Kelas 7 SMP',
      subject: 'ipa',
      question: 'Besaran berikut yang termasuk besaran pokok dalam Sistem Internasional (SI) beserta satuannya adalah ....',
      options: ['luas (m²)', 'kecepatan (m/s)', 'massa (kilogram)', 'gaya (Newton)'],
      answerIndex: 2,
      explanation: 'Massa dengan satuan kilogram (kg) adalah salah satu dari 7 besaran pokok SI. Luas, kecepatan, dan gaya adalah besaran turunan.'
    },
    {
      id: 'ipa-smp-2',
      level: 'SMP',
      grade: 'Kelas 7–8 SMP',
      subject: 'ipa',
      question: 'Organel sel tumbuhan yang berfungsi sebagai tempat berlangsungnya fotosintesis adalah ....',
      options: ['mitokondria', 'kloroplas', 'ribosom', 'lisosom'],
      answerIndex: 1,
      explanation: 'Kloroplas mengandung klorofil (zat hijau daun) yang menangkap energi cahaya untuk fotosintesis.'
    },
    {
      id: 'ipa-smp-3',
      level: 'SMP',
      grade: 'Kelas 8 SMP',
      subject: 'ipa',
      question: 'Jika sebuah benda bermassa 4 kg diberi gaya sebesar 20 N, maka percepatan benda tersebut adalah ....',
      options: ['0,2 m/s²', '5 m/s²', '16 m/s²', '80 m/s²'],
      answerIndex: 1,
      explanation: 'Menurut Hukum II Newton: F = m × a, sehingga a = F / m = 20 / 4 = 5 m/s².'
    },
    {
      id: 'ipa-smp-4',
      level: 'SMP',
      grade: 'Kelas 8 SMP',
      subject: 'ipa',
      question: 'Enzim amilase yang terdapat pada air liur berfungsi untuk mengubah zat tepung (amilum) menjadi ....',
      options: ['asam amino', 'asam lemak', 'gula sederhana (maltosa)', 'vitamin'],
      answerIndex: 2,
      explanation: 'Enzim amilase (ptialin) di mulut memecah amilum menjadi gula sederhana seperti maltosa.'
    },
    {
      id: 'ipa-smp-5',
      level: 'SMP',
      grade: 'Kelas 9 SMP',
      subject: 'ipa',
      question: 'Besar kuat arus listrik yang mengalir pada penghantar berhambatan 6 Ω jika dihubungkan dengan tegangan 12 V adalah ....',
      options: ['0,5 A', '2 A', '6 A', '72 A'],
      answerIndex: 1,
      explanation: 'Berdasarkan Hukum Ohm: I = V / R = 12 V / 6 Ω = 2 Ampere.'
    },

    // ==================== IPS SD ====================
    {
      id: 'ips-sd-1',
      level: 'SD',
      grade: 'Kelas 4–5 SD',
      subject: 'ips',
      question: 'Bentuk kenampakan alam berupa daratan yang menjorok ke laut disebut ....',
      options: ['teluk', 'tanjung', 'selat', 'palung'],
      answerIndex: 1,
      explanation: 'Tanjung (semenanjung) adalah daratan yang menjorok ke laut, sedangkan teluk adalah laut yang menjorok ke daratan.'
    },
    {
      id: 'ips-sd-2',
      level: 'SD',
      grade: 'Kelas 5 SD',
      subject: 'ips',
      question: 'Kerajaan Hindu tertua di Indonesia yang terletak di Kalimantan Timur adalah Kerajaan ....',
      options: ['Majapahit', 'Sriwijaya', 'Kutai', 'Tarumanegara'],
      answerIndex: 2,
      explanation: 'Kerajaan Kutai (abad ke-4 M) di Kalimantan Timur adalah kerajaan Hindu tertua di Indonesia dengan rajanya yang terkenal, Mulawarman.'
    },
    {
      id: 'ips-sd-3',
      level: 'SD',
      grade: 'Kelas 5–6 SD',
      subject: 'ips',
      question: 'Kegiatan menyalurkan barang dari produsen kepada konsumen disebut ....',
      options: ['produksi', 'konsumsi', 'distribusi', 'ekspor'],
      answerIndex: 2,
      explanation: 'Distribusi adalah kegiatan ekonomi yang menyalurkan barang/jasa dari produsen ke konsumen.'
    },
    {
      id: 'ips-sd-4',
      level: 'SD',
      grade: 'Kelas 6 SD',
      subject: 'ips',
      question: 'Proklamasi Kemerdekaan Indonesia dibacakan oleh Ir. Soekarno pada tanggal ....',
      options: ['1 Juni 1945', '17 Agustus 1945', '18 Agustus 1945', '10 November 1945'],
      answerIndex: 1,
      explanation: 'Proklamasi Kemerdekaan Republik Indonesia dibacakan pada hari Jumat, 17 Agustus 1945 di Jakarta.'
    },

    // ==================== IPS SMP ====================
    {
      id: 'ips-smp-1',
      level: 'SMP',
      grade: 'Kelas 7 SMP',
      subject: 'ips',
      question: 'Secara astronomis, wilayah Indonesia terletak pada posisi ....',
      options: [
        '6° LU – 11° LS dan 95° BT – 141° BT',
        '6° LS – 11° LU dan 95° BB – 141° BB',
        '11° LU – 6° LS dan 90° BT – 140° BT',
        '6° LU – 11° LS dan 95° BB – 141° BT'
      ],
      answerIndex: 0,
      explanation: 'Letak astronomis Indonesia berada di 6° LU – 11° LS dan 95° BT – 141° BT.'
    },
    {
      id: 'ips-smp-2',
      level: 'SMP',
      grade: 'Kelas 7–8 SMP',
      subject: 'ips',
      question: 'Organisasi kerja sama negara-negara di kawasan Asia Tenggara yang didirikan pada 8 Agustus 1967 adalah ....',
      options: ['APEC', 'ASEAN', 'OPEC', 'UNESCO'],
      answerIndex: 1,
      explanation: 'ASEAN (Association of Southeast Asian Nations) didirikan melalui Deklarasi Bangkok pada 8 Agustus 1967.'
    },
    {
      id: 'ips-smp-3',
      level: 'SMP',
      grade: 'Kelas 8 SMP',
      subject: 'ips',
      question: 'Perpindahan status sosial seseorang dari kedudukan rendah ke kedudukan yang lebih tinggi disebut mobilitas sosial ....',
      options: ['horizontal', 'vertikal naik (social climbing)', 'vertikal turun (social sinking)', 'antargenerasi'],
      answerIndex: 1,
      explanation: 'Social climbing atau mobilitas vertikal naik terjadi ketika status sosial seseorang meningkat.'
    },
    {
      id: 'ips-smp-4',
      level: 'SMP',
      grade: 'Kelas 9 SMP',
      subject: 'ips',
      question: 'Peristiwa Rengasdengklok pada 16 Agustus 1945 bertujuan untuk ....',
      options: [
        'Menyerahkan kekuasaan kepada Sekutu',
        'Menjauhkan Soekarno-Hatta dari pengaruh Jepang agar segera memproklamasikan kemerdekaan',
        'Merumuskan dasar negara Pancasila',
        'Membentuk tentara keamanan rakyat'
      ],
      answerIndex: 1,
      explanation: 'Golongan muda mengamankan Soekarno dan Hatta ke Rengasdengklok agar proklamasi kemerdekaan segera dilaksanakan tanpa campur tangan Jepang.'
    },

    // ==================== BAHASA INGGRIS SD ====================
    {
      id: 'ing-sd-1',
      level: 'SD',
      grade: 'Kelas 4 SD',
      subject: 'inggris',
      question: 'What is the English word for "kucing"?',
      options: ['Dog', 'Cat', 'Bird', 'Rabbit'],
      answerIndex: 1,
      explanation: '"Cat" means kucing dalam Bahasa Indonesia.'
    },
    {
      id: 'ing-sd-2',
      level: 'SD',
      grade: 'Kelas 4–5 SD',
      subject: 'inggris',
      question: 'Complete the sentence: "Rani ... reading a story book in the classroom."',
      options: ['am', 'is', 'are', 'be'],
      answerIndex: 1,
      explanation: 'Subjek tunggal orang ketiga seperti "Rani" menggunakan to be "is" dalam present continuous tense.'
    },
    {
      id: 'ing-sd-3',
      level: 'SD',
      grade: 'Kelas 5–6 SD',
      subject: 'inggris',
      question: 'Which of the following is an adjective (kata sifat)?',
      options: ['Run', 'Happy', 'Quickly', 'School'],
      answerIndex: 1,
      explanation: '"Happy" (senang/bahagia) adalah adjective (kata sifat). Run = kata kerja, quickly = kata keterangan, school = kata benda.'
    },
    {
      id: 'ing-sd-4',
      level: 'SD',
      grade: 'Kelas 5–6 SD',
      subject: 'inggris',
      question: 'Today is Wednesday. Tomorrow will be ....',
      options: ['Tuesday', 'Thursday', 'Friday', 'Saturday'],
      answerIndex: 1,
      explanation: 'Hari setelah Wednesday (Rabu) adalah Thursday (Kamis).'
    },

    // ==================== BAHASA INGGRIS SMP ====================
    {
      id: 'ing-smp-1',
      level: 'SMP',
      grade: 'Kelas 7 SMP',
      subject: 'inggris',
      question: 'Choose the correct greeting: "It is 8 PM. How should you greet someone?"',
      options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'],
      answerIndex: 2,
      explanation: '"Good evening" digunakan sebagai sapaan saat bertemu di malam hari. "Good night" digunakan untuk berpamitan tidur.'
    },
    {
      id: 'ing-smp-2',
      level: 'SMP',
      grade: 'Kelas 7–8 SMP',
      subject: 'inggris',
      question: '"They ... to Bali for vacation last December."',
      options: ['go', 'goes', 'went', 'gone'],
      answerIndex: 2,
      explanation: 'Keterangan waktu "last December" menunjukkan Simple Past Tense, jadi menggunakan kata kerja bentuk kedua (V2), yaitu "went".'
    },
    {
      id: 'ing-smp-3',
      level: 'SMP',
      grade: 'Kelas 8 SMP',
      subject: 'inggris',
      question: 'Mount Everest is ... mountain in the world.',
      options: ['high', 'higher', 'the highest', 'most high'],
      answerIndex: 2,
      explanation: 'Untuk superlative (paling/tertinggi) dari kata sifat 1 suku kata "high", bentuknya adalah "the highest".'
    },
    {
      id: 'ing-smp-4',
      level: 'SMP',
      grade: 'Kelas 9 SMP',
      subject: 'inggris',
      question: '"The classroom is cleaned by Budi every morning." The active voice of this sentence is ....',
      options: [
        'Budi cleaned the classroom every morning.',
        'Budi cleans the classroom every morning.',
        'Budi is cleaning the classroom every morning.',
        'Budi will clean the classroom every morning.'
      ],
      answerIndex: 1,
      explanation: 'Bentuk pasif Simple Present Tense (is cleaned) diubah ke kalimat aktif menjadi Simple Present Tense: Budi cleans the classroom.'
    }
  ];

  global.SOAL_BANK = {
    subjects: SUBJECTS,
    questions: QUESTIONS
  };
})(window);

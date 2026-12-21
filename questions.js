/* Katalog paket latihan SD-SMP-SMA (Cross-platform plain JS global) */
(function (global) {
  'use strict';

  var SUBJECTS = [
    { id: 'matematika', name: 'Matematika', icon: '🧮', description: 'Berhitung, pecahan, aljabar & geometri' },
    { id: 'indonesia', name: 'Bahasa Indonesia', icon: '📖', description: 'Ejaan, kalimat, paragraf & sastra' },
    { id: 'ipa', name: 'IPA (Sains)', icon: '🔬', description: 'Makhluk hidup, energi, fisika & biologi' },
    { id: 'ips', name: 'IPS', icon: '🌍', description: 'Sejarah, geografi, ekonomi & masyarakat' },
    { id: 'inggris', name: 'Bahasa Inggris', icon: '🗣️', description: 'Vocabulary, grammar & reading' },
    { id: 'penalaran', name: 'Penalaran', icon: '🧠', description: 'Numerasi, aljabar, logika, dan pemecahan masalah' },
    { id: 'semua', name: 'Semua', icon: '📚', description: 'Latihan gabungan lintas mata pelajaran' },
    {
      id: 'sd-2-matematika-uas1-01',
      quizName: 'uas1-01',
      name: 'UAS Semester 1',
      icon: '🧮',
      description: '25 soal Matematika SD Kelas 2',
      subject: 'matematika',
      href: 'sd-2/matematika/uas1-01.html',
      difficulty: 100,
      level: 'sd-2',
      questionCount: 25
    },
    {
      id: 'sd-2-matematika-uas2-01',
      quizName: 'uas2-01',
      name: 'UAS Semester 2',
      icon: '🧮',
      description: '25 soal Matematika SD Kelas 2',
      subject: 'matematika',
      href: 'sd-2/matematika/uas2-01.html',
      difficulty: 100,
      level: 'sd-2',
      questionCount: 25
    },
    {
      id: 'sd-5-matematika-uas1-01a',
      quizName: 'uas1-01a',
      name: 'UAS Semester 1 (Bagian A)',
      icon: '🧮',
      description: 'Bagian A (soal 1–25) Matematika SD Kelas 5',
      subject: 'matematika',
      href: 'sd-5/matematika/uas1-01a.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 25
    },
    {
      id: 'sd-5-matematika-uas1-01b',
      quizName: 'uas1-01b',
      name: 'UAS Semester 1 (Bagian B)',
      icon: '🧮',
      description: 'Bagian B (soal 26–50) Matematika SD Kelas 5',
      subject: 'matematika',
      href: 'sd-5/matematika/uas1-01b.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 25
    },
    {
      id: 'sd-5-matematika-uas1-01c',
      quizName: 'uas1-01c',
      name: 'UAS Semester 1 (Bagian C)',
      icon: '🧮',
      description: 'Bagian C (soal 51–75) Matematika SD Kelas 5',
      subject: 'matematika',
      href: 'sd-5/matematika/uas1-01c.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 25
    },
    {
      id: 'sd-5-matematika-uas1-01d',
      quizName: 'uas1-01d',
      name: 'UAS Semester 1 (Bagian D)',
      icon: '🧮',
      description: 'Bagian D (soal 76–100) Matematika SD Kelas 5',
      subject: 'matematika',
      href: 'sd-5/matematika/uas1-01d.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 25
    },
    {
      id: 'sd-5-matematika-uas1-02a',
      quizName: 'uas1-02a',
      name: 'UAS Semester 1 Paket 2 (Bagian A)',
      icon: '🧮',
      description: 'Bagian A (pilihan ganda) Matematika SD Kelas 5',
      subject: 'matematika',
      href: 'sd-5/matematika/uas1-02a.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 20
    },
    {
      id: 'sd-5-matematika-uas1-02b',
      quizName: 'uas1-02b',
      name: 'UAS Semester 1 Paket 2 (Bagian B)',
      icon: '🧮',
      description: 'Bagian B (pilihan ganda, isian & uraian) Matematika SD Kelas 5',
      subject: 'matematika',
      href: 'sd-5/matematika/uas1-02b.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 20
    },
    {
      id: 'smp-7-ipa-uas1-01',
      quizName: 'uas1-01',
      name: 'UAS Semester 1',
      icon: '🔬',
      description: '10 soal IPA SMP Kelas 7 tentang besaran, kalor, termometer, dan reaksi kimia',
      subject: 'ipa',
      href: 'smp-7/ipa/uas1-01.html',
      difficulty: 100,
      level: 'smp-7',
      questionCount: 10
    },
    {
      id: 'smp-8-ipa-uas1-01',
      quizName: 'uas1-01',
      name: 'UAS Semester 1',
      icon: '🔬',
      description: '20 soal IPA SMP Kelas 8 (Sel, Tubuh Makhluk Hidup, Usaha & Pesawat Sederhana)',
      subject: 'ipa',
      href: 'smp-8/ipa/uas1-01.html',
      difficulty: 100,
      level: 'smp-8',
      questionCount: 20
    },
    {
      id: 'smp-8-ipa-uas1-02',
      quizName: 'uas1-02',
      name: 'UAS Semester 1 (Paket 2)',
      icon: '🔬',
      description: '20 soal IPA SMP Kelas 8 tentang gaya, Hukum Newton, dan ciri makhluk hidup',
      subject: 'ipa',
      href: 'smp-8/ipa/uas1-02.html',
      difficulty: 100,
      level: 'smp-8',
      questionCount: 20
    },
    {
      id: 'smp-8-ipa-uas1-03',
      quizName: 'uas1-03',
      name: 'UAS Semester 1 (Paket 3)',
      icon: '🔬',
      description: '30 soal IPA SMP Kelas 8 Semester 1 berstandar nasional, 30% lebih menantang dari standar',
      subject: 'ipa',
      href: 'smp-8/ipa/uas1-03.html',
      difficulty: 130,
      level: 'smp-8',
      questionCount: 30
    },
    {
      id: 'smp-8-inggris-uas2-01',
      quizName: 'uas2-01',
      name: 'UAS Semester 2',
      icon: '🗣️',
      description: '30 soal Bahasa Inggris SMP Kelas 8 dengan teks bacaan panjang dan tingkat kesulitan 120',
      subject: 'inggris',
      href: 'smp-8/inggris/uas2-01.html',
      difficulty: 120,
      level: 'smp-8',
      questionCount: 30
    },
    {
      id: 'smp-9-inggris-tka-smp-01a',
      quizName: 'tka-smp-01a',
      name: 'TKA-SMP (Bagian A)',
      icon: '🗣️',
      description: 'Bagian A: soal 1–25 Bahasa Inggris SMP kelas 9 (reading, grammar, vocabulary & text structure)',
      subject: 'inggris',
      href: 'smp-9/inggris/tka-smp-01a.html',
      difficulty: 120,
      level: 'smp-9',
      questionCount: 25
    },
    {
      id: 'smp-9-inggris-tka-smp-01b',
      quizName: 'tka-smp-01b',
      name: 'TKA-SMP (Bagian B)',
      icon: '🗣️',
      description: 'Bagian B: soal 26–50 Bahasa Inggris SMP kelas 9 (narrative, procedure, cloze & text structure)',
      subject: 'inggris',
      href: 'smp-9/inggris/tka-smp-01b.html',
      difficulty: 120,
      level: 'smp-9',
      questionCount: 25
    },
    {
      id: 'smp-7-ipa-uas2-01a',
      quizName: 'uas2-01a',
      name: 'UAS Semester 2 (Bagian A)',
      icon: '🔬',
      description: 'Bagian A: 30 soal IPA SMP Kelas 7 tentang pengukuran, materi, sel, kalor, energi, ekologi, dan antariksa',
      subject: 'ipa',
      href: 'smp-7/ipa/uas2-01a.html',
      difficulty: 100,
      level: 'smp-7',
      questionCount: 30
    },
    {
      id: 'smp-7-ipa-uas2-01b',
      quizName: 'uas2-01b',
      name: 'UAS Semester 2 (Bagian B)',
      icon: '🔬',
      description: 'Bagian B: 30 soal IPA SMP Kelas 7 tentang cahaya, kalor, gaya, listrik, sel, ekologi, konservasi, dan antariksa',
      subject: 'ipa',
      href: 'smp-7/ipa/uas2-01b.html',
      difficulty: 100,
      level: 'smp-7',
      questionCount: 30
    },
    {
      id: 'smp-7-ipa-uas2-02',
      quizName: 'uas2-02',
      name: 'UAS Semester 2 (Paket 2)',
      icon: '🔬',
      description: '20 soal orisinal pilihan ganda IPA SMP kelas 7 tentang makhluk hidup, taksonomi, Tata Surya, dan fenomena astronomi',
      subject: 'ipa',
      href: 'smp-7/ipa/uas2-02.html',
      difficulty: 110,
      level: 'smp-7',
      questionCount: 20
    },
    {
      id: 'masuk-sma-semua-latihan-01a',
      quizName: 'latihan-01a',
      name: 'Latihan 01 (Bagian A)',
      icon: '📚',
      description: 'Bagian A: Penalaran, Matematika & IPA persiapan masuk SMA',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-01a.html',
      difficulty: 100,
      level: 'masuk-sma',
      questionCount: 30
    },
    {
      id: 'masuk-sma-semua-latihan-01b',
      quizName: 'latihan-01b',
      name: 'Latihan 01 (Bagian B)',
      icon: '📚',
      description: 'Bagian B: IPA, IPS, Bahasa Inggris & PAI persiapan masuk SMA',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-01b.html',
      difficulty: 100,
      level: 'masuk-sma',
      questionCount: 30
    },
    {
      id: 'masuk-sma-penalaran-latihan-02a',
      quizName: 'latihan-02a',
      name: 'Latihan 02 (Bagian A)',
      icon: '🧠',
      description: 'Bagian A: Numerasi, matematika, dan logika masuk SMA',
      subject: 'penalaran',
      href: 'masuk-sma/penalaran/latihan-02a.html',
      difficulty: 100,
      level: 'masuk-sma',
      questionCount: 23
    },
    {
      id: 'masuk-sma-penalaran-latihan-02b',
      quizName: 'latihan-02b',
      name: 'Latihan 02 (Bagian B)',
      icon: '🧠',
      description: 'Bagian B: Numerasi, matematika, dan logika masuk SMA',
      subject: 'penalaran',
      href: 'masuk-sma/penalaran/latihan-02b.html',
      difficulty: 100,
      level: 'masuk-sma',
      questionCount: 22
    }
  ];

  global.SOAL_BANK = {
    subjects: SUBJECTS
  };
})(window);

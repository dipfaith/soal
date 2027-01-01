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
      name: 'UAS Semester 1 — Bagian A',
      icon: '🗣️',
      description: '12 soal orisinal Bahasa Inggris SD Kelas 6, tingkat kesulitan 110',
      subject: 'inggris',
      href: 'sd-6/inggris/uas1-01a.html',
      difficulty: 110,
      level: 'sd-6',
      questionCount: 12
    },
    {
      name: 'UAS Semester 1 — Bagian B',
      icon: '🗣️',
      description: '12 soal orisinal Bahasa Inggris SD Kelas 6, tingkat kesulitan 110',
      subject: 'inggris',
      href: 'sd-6/inggris/uas1-01b.html',
      difficulty: 110,
      level: 'sd-6',
      questionCount: 12
    },
    {
      name: 'UAS Semester 1 — Bagian C',
      icon: '🗣️',
      description: '12 soal orisinal Bahasa Inggris SD Kelas 6, tingkat kesulitan 110',
      subject: 'inggris',
      href: 'sd-6/inggris/uas1-01c.html',
      difficulty: 110,
      level: 'sd-6',
      questionCount: 12
    },
    {
      name: 'UAS Semester 1 — Bagian A',
      icon: '🗣️',
      description: '15 soal orisinal Bahasa Inggris SD Kelas 3, tingkat kesulitan 110',
      subject: 'inggris',
      href: 'sd-3/inggris/uas1-01a.html',
      difficulty: 110,
      level: 'sd-3',
      questionCount: 15
    },
    {
      name: 'UAS Semester 1 — Bagian B',
      icon: '🗣️',
      description: '15 soal orisinal Bahasa Inggris SD Kelas 3, tingkat kesulitan 110',
      subject: 'inggris',
      href: 'sd-3/inggris/uas1-01b.html',
      difficulty: 110,
      level: 'sd-3',
      questionCount: 15
    },
    {
      name: 'UAS Semester 1 — Bagian C',
      icon: '🗣️',
      description: '15 soal orisinal Bahasa Inggris SD Kelas 3, tingkat kesulitan 110',
      subject: 'inggris',
      href: 'sd-3/inggris/uas1-01c.html',
      difficulty: 110,
      level: 'sd-3',
      questionCount: 15
    },
    {
      name: 'UAS Semester 1 — Bagian D',
      icon: '🗣️',
      description: '12 soal orisinal Bahasa Inggris SD Kelas 3, tingkat kesulitan 110',
      subject: 'inggris',
      href: 'sd-3/inggris/uas1-01d.html',
      difficulty: 110,
      level: 'sd-3',
      questionCount: 12
    },
    {
      name: 'UAS Semester 1 — Bagian A',
      icon: '🗣️',
      description: '14 soal Bahasa Inggris SD Kelas 2',
      subject: 'inggris',
      href: 'sd-2/inggris/uas1-01a.html',
      difficulty: 100,
      level: 'sd-2',
      questionCount: 14
    },
    {
      name: 'UAS Semester 1 — Bagian B',
      icon: '🗣️',
      description: '13 soal Bahasa Inggris SD Kelas 2',
      subject: 'inggris',
      href: 'sd-2/inggris/uas1-01b.html',
      difficulty: 100,
      level: 'sd-2',
      questionCount: 13
    },
    {
      name: 'UAS Semester 1 — Bagian C',
      icon: '🗣️',
      description: '13 soal Bahasa Inggris SD Kelas 2',
      subject: 'inggris',
      href: 'sd-2/inggris/uas1-01c.html',
      difficulty: 100,
      level: 'sd-2',
      questionCount: 13
    },
    {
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
      name: 'UAS Semester 2 Set 1',
      icon: '🧮',
      description: '10 soal orisinal Matematika SD Kelas 2, tingkat kesulitan 100',
      subject: 'matematika',
      href: 'sd-2/matematika/uas2-02.html',
      difficulty: 100,
      level: 'sd-2',
      questionCount: 10
    },
    {
      name: 'UAS Semester 2 Set 2',
      icon: '🧮',
      description: '10 soal orisinal Matematika SD Kelas 2, tingkat kesulitan 105',
      subject: 'matematika',
      href: 'sd-2/matematika/uas2-03.html',
      difficulty: 105,
      level: 'sd-2',
      questionCount: 10
    },
    {
      name: 'UAS Semester 2 Set 3',
      icon: '🧮',
      description: '10 soal orisinal Matematika SD Kelas 2, tingkat kesulitan 110',
      subject: 'matematika',
      href: 'sd-2/matematika/uas2-04.html',
      difficulty: 110,
      level: 'sd-2',
      questionCount: 10
    },
    {
      name: 'UAS Semester 2 Set 4',
      icon: '🧮',
      description: '10 soal orisinal Matematika SD Kelas 2, tingkat kesulitan 100',
      subject: 'matematika',
      href: 'sd-2/matematika/uas2-05.html',
      difficulty: 100,
      level: 'sd-2',
      questionCount: 10
    },
    {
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
      name: 'UAS Semester 2 (Bagian A)',
      icon: '🗣️',
      description: '14 soal orisinal Bahasa Inggris SD Kelas 5',
      subject: 'inggris',
      href: 'sd-5/inggris/uas2-01a.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 14
    },
    {
      name: 'UAS Semester 2 (Bagian B)',
      icon: '🗣️',
      description: '13 soal orisinal Bahasa Inggris SD Kelas 5',
      subject: 'inggris',
      href: 'sd-5/inggris/uas2-01b.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 13
    },
    {
      name: 'UAS Semester 2 (Bagian C)',
      icon: '🗣️',
      description: '13 soal orisinal Bahasa Inggris SD Kelas 5',
      subject: 'inggris',
      href: 'sd-5/inggris/uas2-01c.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 13
    },
    {
      name: 'UAS Semester 1 (Set 1)',
      icon: '🔬',
      description: 'Set 1 dari 5: 10 soal orisinal IPA SD Kelas 5',
      subject: 'ipa',
      href: 'sd-5/ipa/uas1-01.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 10
    },
    {
      name: 'UAS Semester 1 (Set 2)',
      icon: '🔬',
      description: 'Set 2 dari 5: 10 soal orisinal IPA SD Kelas 5',
      subject: 'ipa',
      href: 'sd-5/ipa/uas1-02.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 10
    },
    {
      name: 'UAS Semester 1 (Set 3)',
      icon: '🔬',
      description: 'Set 3 dari 5: 10 soal orisinal IPA SD Kelas 5',
      subject: 'ipa',
      href: 'sd-5/ipa/uas1-03.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 10
    },
    {
      name: 'UAS Semester 1 (Set 4)',
      icon: '🔬',
      description: 'Set 4 dari 5: 10 soal orisinal IPA SD Kelas 5',
      subject: 'ipa',
      href: 'sd-5/ipa/uas1-04.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 10
    },
    {
      name: 'UAS Semester 1 (Set 5)',
      icon: '🔬',
      description: 'Set 5 dari 5: 10 soal orisinal IPA SD Kelas 5',
      subject: 'ipa',
      href: 'sd-5/ipa/uas1-05.html',
      difficulty: 100,
      level: 'sd-5',
      questionCount: 10
    },
    {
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
      name: 'Latihan 02',
      icon: '📚',
      description: '15 soal orisinal besaran, optika, listrik, dan mekanika untuk persiapan masuk SMA',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-02.html',
      difficulty: 110,
      level: 'masuk-sma',
      questionCount: 15
    },
    {
      name: 'Latihan 03',
      icon: '📚',
      description: '15 soal orisinal ekonomi, kebijakan publik, dan bahasa Indonesia untuk persiapan masuk SMA',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-03.html',
      difficulty: 110,
      level: 'masuk-sma',
      questionCount: 15
    },
    {
      name: 'Latihan 04',
      icon: '📚',
      description: '15 soal orisinal TPA verbal, kuantitatif, dan penalaran untuk persiapan masuk SMA',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-04.html',
      difficulty: 110,
      level: 'masuk-sma',
      questionCount: 15
    },
    {
      name: 'Latihan 05',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran untuk persiapan masuk SMA',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-05.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06a',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06a.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06b',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06b.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06c',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06c.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06d',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06d.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06e',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06e.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06f',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06f.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06g',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06g.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06h',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06h.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06i',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06i.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06j',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06j.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06k',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06k.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06l',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06l.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06m',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06m.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06n',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06n.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06o',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06o.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06p',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06p.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06q',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06q.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06r',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06r.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06s',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06s.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06t',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06t.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06u',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06u.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06v',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06v.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06w',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06w.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06x',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06x.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06y',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06y.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 06z',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-06z.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07a',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07a.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07b',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07b.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07c',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07c.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07d',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07d.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07e',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07e.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07f',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07f.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07g',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07g.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07h',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07h.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07i',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07i.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07j',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07j.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07k',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07k.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07l',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07l.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07m',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07m.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07n',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07n.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07o',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07o.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07p',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07p.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07q',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07q.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07r',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07r.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07s',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07s.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07t',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07t.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07u',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07u.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07v',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07v.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07w',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07w.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
      name: 'Latihan 07x',
      icon: '📚',
      description: '20 soal orisinal TPA antonim, analogi, kuantitatif, dan penalaran tingkat kesulitan 120',
      subject: 'semua',
      href: 'masuk-sma/semua/latihan-07x.html',
      difficulty: 120,
      level: 'masuk-sma',
      questionCount: 20
    },
    {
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

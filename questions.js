/* Katalog paket latihan SD-SMP (Cross-platform plain JS global) */
(function (global) {
  'use strict';

  var SUBJECTS = [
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
      description: '100 soal Matematika SD Kelas 5',
      subject: 'matematika',
      href: 'sd-5/matematika-uas1-1.html',
      level: 'sd-5',
      questionCount: 100
    },
    {
      id: 'matematika-sd5-uas1-2',
      name: 'Matematika — UAS Semester 1 Paket 2',
      icon: '🧮',
      description: '40 soal Matematika SD Kelas 5',
      subject: 'matematika',
      href: 'sd-5/matematika-uas1-2.html',
      level: 'sd-5',
      questionCount: 40
    }
  ];

  global.SOAL_BANK = {
    subjects: SUBJECTS
  };
})(window);

import type { CultureEntry, QuizQuestion } from '@/lib/types';

/**
 * ⚠️ MOCK DATA — placeholder pengembangan UI, isVerified: false.
 * Urutan waktu & detail sejarah WAJIB diverifikasi ke sumber resmi
 * (situs pemerintah daerah, dinas kebudayaan, referensi akademik)
 * sebelum dipakai sebagai konten final.
 */
export const cultureTimeline: CultureEntry[] = [
  {
    id: 'c1',
    year: 'Perlu verifikasi',
    title: 'Asal-usul nama Lamongan',
    summary: 'Cerita rakyat seputar asal nama daerah — perlu diverifikasi.',
    detail: 'Detail lengkap perlu diverifikasi — placeholder pengembangan UI.',
    isVerified: false,
  },
  {
    id: 'c2',
    year: 'Perlu verifikasi',
    title: 'Peran Wali Songo di wilayah pesisir',
    summary: 'Jejak penyebaran Islam di kawasan pesisir utara — perlu diverifikasi.',
    detail: 'Detail lengkap perlu diverifikasi — placeholder pengembangan UI.',
    isVerified: false,
  },
  {
    id: 'c3',
    year: 'Perlu verifikasi',
    title: 'Perkembangan sebagai daerah otonom',
    summary: 'Tonggak administratif dalam sejarah Lamongan — perlu diverifikasi.',
    detail: 'Detail lengkap perlu diverifikasi — placeholder pengembangan UI.',
    isVerified: false,
  },
  {
    id: 'c4',
    year: 'Perlu verifikasi',
    title: 'Tradisi dan kesenian lokal',
    summary: 'Kesenian dan tradisi yang berkembang di masyarakat Lamongan — perlu diverifikasi.',
    detail: 'Detail lengkap perlu diverifikasi — placeholder pengembangan UI.',
    isVerified: false,
  },
];

export const cultureFacts: CultureEntry[] = [
  {
    id: 'fact1',
    title: 'Julukan "Kota Soto"',
    summary: 'Lamongan dikenal luas lewat kuliner Soto Lamongan yang tersebar ke banyak kota.',
    detail: 'Detail lengkap perlu diverifikasi — placeholder pengembangan UI.',
    isVerified: false,
  },
  {
    id: 'fact2',
    title: 'Kawasan pesisir & agraris',
    summary: 'Lamongan memiliki wilayah pesisir sekaligus dataran pertanian yang luas.',
    detail: 'Detail lengkap perlu diverifikasi — placeholder pengembangan UI.',
    isVerified: false,
  },
  {
    id: 'fact3',
    title: 'Pusat wisata religi Wali Songo',
    summary: 'Beberapa situs religi penting terkait Wali Songo berada di wilayah ini.',
    detail: 'Detail lengkap perlu diverifikasi — placeholder pengembangan UI.',
    isVerified: false,
  },
];

export const cultureQuiz: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Soto Lamongan biasanya ditaburi dengan bubuk khas bernama apa?',
    options: ['Koya', 'Bumbu kacang', 'Kerupuk udang', 'Serundeng'],
    correctIndex: 0,
    explanation: 'Koya adalah bubuk campuran kerupuk dan bawang putih goreng, ciri khas Soto Lamongan.',
  },
  {
    id: 'q2',
    question: 'Makam salah satu Wali Songo yang berada di Lamongan adalah makam...',
    options: ['Sunan Kalijaga', 'Sunan Drajat', 'Sunan Gunung Jati', 'Sunan Bonang'],
    correctIndex: 1,
    explanation: 'Makam Sunan Drajat berada di kawasan Paciran, Lamongan.',
  },
  {
    id: 'q3',
    question: 'Wisata Bahari Lamongan (WBL) berlokasi di kecamatan mana?',
    options: ['Sugio', 'Brondong', 'Paciran', 'Babat'],
    correctIndex: 2,
    explanation: 'WBL terletak di kawasan pesisir Paciran, Lamongan.',
  },
];

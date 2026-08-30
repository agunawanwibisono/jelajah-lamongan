import type { Destination } from '@/lib/types';

/**
 * ⚠️ CATATAN VERIFIKASI DATA
 * Seluruh entri di bawah ini adalah MOCK DATA untuk keperluan pengembangan UI.
 * Nama tempat sebagian besar memang nyata (dikenal umum sebagai destinasi Lamongan),
 * namun deskripsi, fakta unik, rating, dan jumlah gambar BELUM diverifikasi terhadap
 * sumber resmi (Dinas Pariwisata setempat / referensi terpercaya).
 * `isVerified: false` menandai ini di seluruh UI (lihat badge "Perlu verifikasi").
 * Ganti dengan data dari Supabase setelah proses verifikasi selesai.
 */
export const destinations: Destination[] = [
  {
    id: 'd1',
    slug: 'wisata-bahari-lamongan',
    name: 'Wisata Bahari Lamongan (WBL)',
    location: 'Paciran, Lamongan',
    category: 'buatan',
    shortDescription: 'Taman rekreasi pesisir dengan wahana keluarga dan area pantai.',
    longDescription:
      'Deskripsi lengkap perlu diverifikasi — placeholder untuk pengembangan UI. Umumnya dikenal sebagai kawasan wisata terpadu di pesisir utara Lamongan dengan berbagai wahana permainan.',
    images: ['/images/destinations/wbl-1.jpg', '/images/destinations/wbl-2.jpg'],
    funFacts: ['Fakta ini perlu diverifikasi sebelum publikasi.'],
    popularity: 4.4,
    isVerified: false,
  },
  {
    id: 'd2',
    slug: 'goa-maharani',
    name: 'Goa Maharani',
    location: 'Paciran, Lamongan',
    category: 'alam',
    shortDescription: 'Gua alami dengan formasi stalaktit dan stalagmit, dikembangkan sebagai wisata edukatif.',
    longDescription:
      'Deskripsi lengkap perlu diverifikasi — placeholder untuk pengembangan UI.',
    images: ['/images/destinations/goa-maharani-1.jpg'],
    funFacts: ['Fakta ini perlu diverifikasi sebelum publikasi.'],
    popularity: 4.3,
    isVerified: false,
  },
  {
    id: 'd3',
    slug: 'makam-sunan-drajat',
    name: 'Makam Sunan Drajat',
    location: 'Paciran, Lamongan',
    category: 'religi',
    shortDescription: 'Kompleks makam salah satu Wali Songo, tujuan wisata religi dan edukasi sejarah.',
    longDescription:
      'Deskripsi lengkap perlu diverifikasi — placeholder untuk pengembangan UI.',
    images: ['/images/destinations/sunan-drajat-1.jpg'],
    funFacts: ['Fakta ini perlu diverifikasi sebelum publikasi.'],
    popularity: 4.6,
    isVerified: false,
  },
  {
    id: 'd4',
    slug: 'waduk-gondang',
    name: 'Waduk Gondang',
    location: 'Sugio, Lamongan',
    category: 'alam',
    shortDescription: 'Bendungan besar yang juga dimanfaatkan sebagai area wisata air dan pemancingan.',
    longDescription: 'Deskripsi lengkap perlu diverifikasi — placeholder untuk pengembangan UI.',
    images: ['/images/destinations/waduk-gondang-1.jpg'],
    funFacts: ['Fakta ini perlu diverifikasi sebelum publikasi.'],
    popularity: 4.0,
    isVerified: false,
  },
  {
    id: 'd5',
    slug: 'monumen-van-der-wijck',
    name: 'Monumen Van Der Wijck',
    location: 'Brondong, Lamongan',
    category: 'sejarah',
    shortDescription: 'Monumen peringatan peristiwa tenggelamnya kapal Van der Wijck di perairan Lamongan.',
    longDescription: 'Deskripsi lengkap perlu diverifikasi — placeholder untuk pengembangan UI.',
    images: ['/images/destinations/vdw-1.jpg'],
    funFacts: ['Fakta ini perlu diverifikasi sebelum publikasi.'],
    popularity: 3.9,
    isVerified: false,
  },
  {
    id: 'd6',
    slug: 'pantai-kutang',
    name: 'Pantai Kutang',
    location: 'Brondong, Lamongan',
    category: 'alam',
    shortDescription: 'Pantai dengan hutan mangrove yang menjadi daya tarik ekowisata pesisir.',
    longDescription: 'Deskripsi lengkap perlu diverifikasi — placeholder untuk pengembangan UI.',
    images: ['/images/destinations/pantai-kutang-1.jpg'],
    funFacts: ['Fakta ini perlu diverifikasi sebelum publikasi.'],
    popularity: 4.1,
    isVerified: false,
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

import type { FoodItem } from '@/lib/types';

/**
 * ⚠️ Sama seperti destinations.ts — MOCK DATA, isVerified: false.
 * Nama makanan umum dikenal sebagai kuliner khas Lamongan, tapi detail
 * bahan/cerita asal/fakta di bawah adalah placeholder pengembangan dan
 * WAJIB diverifikasi sebelum ditampilkan sebagai fakta final ke publik.
 */
export const foods: FoodItem[] = [
  {
    id: 'f1',
    slug: 'soto-lamongan',
    name: 'Soto Lamongan',
    description: 'Soto ayam dengan kuah bening berbumbu khas, ditaburi koya (bubuk kerupuk & bawang putih).',
    mainIngredients: ['Ayam', 'Koya', 'Soun', 'Kol', 'Telur rebus'],
    originStory: 'Cerita asal perlu diverifikasi — placeholder pengembangan UI.',
    funFact: 'Fakta ini perlu diverifikasi sebelum publikasi.',
    imageUrl: '/images/foods/soto-lamongan.jpg',
    isVerified: false,
  },
  {
    id: 'f2',
    slug: 'tahu-campur',
    name: 'Tahu Campur',
    description: 'Perpaduan tahu goreng, mi, lentho, dan sayuran dengan kuah petis khas.',
    mainIngredients: ['Tahu', 'Mi kuning', 'Lentho', 'Petis udang'],
    originStory: 'Cerita asal perlu diverifikasi — placeholder pengembangan UI.',
    funFact: 'Fakta ini perlu diverifikasi sebelum publikasi.',
    imageUrl: '/images/foods/tahu-campur.jpg',
    isVerified: false,
  },
  {
    id: 'f3',
    slug: 'wingko',
    name: 'Wingko',
    description: 'Kue manis berbahan dasar kelapa parut dan tepung ketan, dipanggang hingga kecokelatan.',
    mainIngredients: ['Kelapa parut', 'Tepung ketan', 'Gula'],
    originStory: 'Cerita asal perlu diverifikasi — placeholder pengembangan UI.',
    funFact: 'Fakta ini perlu diverifikasi sebelum publikasi.',
    imageUrl: '/images/foods/wingko.jpg',
    isVerified: false,
  },
  {
    id: 'f4',
    slug: 'pecel-lele',
    name: 'Pecel Lele',
    description: 'Lele goreng renyah disajikan dengan sambal dan lalapan segar.',
    mainIngredients: ['Ikan lele', 'Sambal', 'Lalapan'],
    originStory: 'Cerita asal perlu diverifikasi — placeholder pengembangan UI.',
    funFact: 'Fakta ini perlu diverifikasi sebelum publikasi.',
    imageUrl: '/images/foods/pecel-lele.jpg',
    isVerified: false,
  },
  {
    id: 'f5',
    slug: 'nasi-boranan',
    name: 'Nasi Boranan',
    description: 'Nasi dengan aneka lauk pilihan yang disiram bumbu boran khas berwarna kehitaman.',
    mainIngredients: ['Nasi', 'Bumbu boran', 'Aneka lauk'],
    originStory: 'Cerita asal perlu diverifikasi — placeholder pengembangan UI.',
    funFact: 'Fakta ini perlu diverifikasi sebelum publikasi.',
    imageUrl: '/images/foods/nasi-boranan.jpg',
    isVerified: false,
  },
];

export function getFoodBySlug(slug: string): FoodItem | undefined {
  return foods.find((f) => f.slug === slug);
}

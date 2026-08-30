# Jelajah Lamongan — Website Edukasi Interaktif

## Status
Tahap 1: arsitektur, setup project, layout/navigasi, dan Home page.
Menyusul: Dashboard, Wisata, Makanan, Budaya, Game Kelompokkan Warna, Game Matching, integrasi Supabase penuh.

## Instalasi

```bash
# 1. Install dependency
npm install

# 2. Salin environment variable
cp .env.local.example .env.local
# lalu isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY
# dari Supabase Project Settings > API

# 3. (Opsional, saat Supabase sudah dipakai) jalankan schema
# Buka Supabase SQL editor lalu jalankan isi supabase/schema.sql

# 4. Jalankan development server
npm run dev
```

Buka http://localhost:3000

## Catatan Data
Semua konten di `/data/*.ts` adalah **mock data** dan ditandai `isVerified: false`.
Jangan menganggapnya sebagai fakta final — lihat komentar di masing-masing file.

## Struktur
Lihat penjelasan arsitektur lengkap di pesan pengembang / dokumentasi proyek.

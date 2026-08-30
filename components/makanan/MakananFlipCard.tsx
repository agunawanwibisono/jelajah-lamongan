'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, RotateCcw } from 'lucide-react';
import type { FoodItem } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';

export function MakananFlipCard({ food }: { food: FoodItem }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`Lihat detail ${food.name}`}
      className="group relative h-72 w-full text-left [perspective:1200px]"
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Sisi depan */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl2 border border-subtle bg-surface p-6 text-center shadow-soft [backface-visibility:hidden] dark:shadow-soft-dark">
          {!food.isVerified && (
            <Badge tone="warning" className="absolute right-3 top-3">
              Perlu verifikasi
            </Badge>
          )}
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-terracotta-100 text-terracotta-600 dark:bg-terracotta-900/40 dark:text-terracotta-300">
            <UtensilsCrossed className="h-7 w-7" aria-hidden />
          </span>
          <h3 className="font-display text-lg font-semibold">{food.name}</h3>
          <p className="text-sm text-secondary">{food.description}</p>
          <span className="mt-2 flex items-center gap-1 text-xs font-medium text-lamongan-700 dark:text-lamongan-300">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Ketuk untuk info lengkap
          </span>
        </div>

        {/* Sisi belakang */}
        <div className="absolute inset-0 flex flex-col justify-center gap-3 rounded-xl2 border border-subtle bg-lamongan-600 p-6 text-white shadow-soft [backface-visibility:hidden] [transform:rotateY(180deg)] dark:shadow-soft-dark">
          <h3 className="font-display text-lg font-semibold">{food.name}</h3>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-lamongan-100">Bahan Utama</p>
            <p className="text-sm">{food.mainIngredients.join(', ')}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-lamongan-100">Asal / Cerita</p>
            <p className="text-sm">{food.originStory}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-lamongan-100">Fakta Menarik</p>
            <p className="text-sm">{food.funFact}</p>
          </div>
        </div>
      </motion.div>
    </button>
  );
}

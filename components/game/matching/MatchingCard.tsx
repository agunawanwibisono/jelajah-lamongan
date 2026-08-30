'use client';

import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MatchingCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
}

export function MatchingCard({ icon: Icon, label, isFlipped, isMatched, onClick }: MatchingCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={isFlipped || isMatched}
      aria-label={isFlipped || isMatched ? label : 'Kartu tertutup'}
      className="aspect-square w-full [perspective:1000px]"
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: isFlipped || isMatched ? 180 : 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Tertutup */}
        <div className="absolute inset-0 flex items-center justify-center rounded-xl border border-subtle bg-gradient-to-br from-lamongan-500 to-lamongan-700 [backface-visibility:hidden]">
          <HelpCircle className="h-6 w-6 text-white/70" aria-hidden />
        </div>
        {/* Terbuka */}
        <div
          className={cn(
            'absolute inset-0 flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 bg-surface [backface-visibility:hidden] [transform:rotateY(180deg)]',
            isMatched ? 'border-emerald-500' : 'border-lamongan-400'
          )}
        >
          <Icon className="h-7 w-7 text-lamongan-600 dark:text-lamongan-300" />
          <span className="px-1 text-center text-[10px] font-medium leading-tight text-secondary">{label}</span>
        </div>
      </motion.div>
    </button>
  );
}

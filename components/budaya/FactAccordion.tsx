'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { CultureEntry } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

export function FactAccordion({ facts }: { facts: CultureEntry[] }) {
  const [openId, setOpenId] = useState<string | null>(facts[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {facts.map((fact) => {
        const isOpen = openId === fact.id;
        return (
          <div key={fact.id} className="overflow-hidden rounded-xl2 border border-subtle bg-surface">
            <button
              onClick={() => setOpenId(isOpen ? null : fact.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
            >
              <span className="flex items-center gap-2 font-display text-sm font-semibold">
                {fact.title}
                {!fact.isVerified && <Badge tone="warning">Perlu verifikasi</Badge>}
              </span>
              <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                <ChevronDown className="h-4 w-4 text-secondary" aria-hidden />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className={cn('px-5 text-sm text-secondary')}
                >
                  <p className="pb-4">{fact.summary}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

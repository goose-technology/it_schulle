'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { X, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        className="bg-neutral-900 text-white py-3 relative z-50"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="hidden sm:flex items-center gap-2 bg-primary-600 px-3 py-1 rounded-full">
                <Gift className="w-4 h-4" />
                <span className="text-sm font-semibold">-60%</span>
              </div>
              <p className="text-sm sm:text-base font-medium">
                Скидка до 60% и курс по ИИ в подарок
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                asChild
                size="sm"
                className="bg-primary-600 hover:bg-primary-700 text-white"
              >
                <Link href="/courses">Выбрать курс</Link>
              </Button>
              <button
                onClick={() => setIsVisible(false)}
                className="p-1 hover:bg-neutral-800 rounded-md transition-colors"
                aria-label="Закрыть баннер"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}


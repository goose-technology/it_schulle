'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { motion } from 'framer-motion';
import { Code, Languages, User } from 'lucide-react';

const directions = [
  {
    icon: Code,
    key: 'it',
    href: '/courses',
    color: 'bg-blue-500',
  },
  {
    icon: Languages,
    key: 'languages',
    href: '/languages',
    color: 'bg-green-500',
  },
  {
    icon: User,
    key: 'tutoring',
    href: '/tutoring',
    color: 'bg-purple-500',
  },
];

export function DirectionsSection() {
  const t = useTranslations('directions');

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            {t('title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {directions.map((direction, index) => {
            const Icon = direction.icon;
            return (
              <motion.div
                key={direction.key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <Link href={direction.href}>
                  <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 p-8 rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer h-full flex flex-col items-center text-center">
                    <div
                      className={`w-16 h-16 ${direction.color} rounded-full flex items-center justify-center mb-4`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                      {t(direction.key)}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


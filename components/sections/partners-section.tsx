'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

const partners = [
  'MPD.Digital',
  'MaierTech',
  'Lemon Energy',
  'KochChemie',
  'AESOLAR',
  'Siemens',
  'SAP',
  'Personio',
];

export function PartnersSection() {
  const t = useTranslations('partners');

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

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={partner}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-neutral-50 p-6 rounded-lg flex items-center justify-center h-24 hover:bg-neutral-100 transition-colors"
            >
              <span className="text-neutral-600 font-medium text-sm md:text-base">
                {partner}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { motion } from 'framer-motion';

export function AboutSection() {
  const t = useTranslations('about');

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            {t('title')}
          </h2>
          <p className="text-lg md:text-xl text-neutral-600 mb-8 leading-relaxed">
            {t('description')}
          </p>
          <Button asChild size="lg">
            <Link href="/courses">{t('cta')}</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}


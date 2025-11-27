'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Users, Target, Heart } from 'lucide-react';

export default function AboutPage() {
  const t = useTranslations('about');

  return (
    <div className="pt-16 md:pt-20">
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
              Мы — сообщество людей, технологий и природы
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 leading-relaxed">
              С 2023 года DeutschIT Academy обучает специалистов, помогая им
              начать карьеру в IT и работать на европейском рынке. Наша миссия —
              объединить образование, инновации и заботу о планете.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                Команда
              </h3>
              <p className="text-neutral-600">
                Преподаватели, менторы и основатели из разных стран Европы
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                Миссия
              </h3>
              <p className="text-neutral-600">
                Объединить образование, инновации и заботу о планете
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                Ценности
              </h3>
              <p className="text-neutral-600">
                Забота об окружающей среде и устойчивое развитие
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}


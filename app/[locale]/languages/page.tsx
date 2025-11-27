'use client';

import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { motion } from 'framer-motion';

const languages = [
  {
    name: 'Немецкий',
    level: 'A1–C1',
    where: 'Германия, Австрия, Швейцария',
  },
  {
    name: 'Английский',
    level: 'B1–C1',
    where: 'Международные команды',
  },
  {
    name: 'Швейцарский немецкий',
    level: 'A1–B2',
    where: 'Цюрих, Люцерн',
  },
  {
    name: 'Итальянский',
    level: 'A1–B2',
    where: 'Тичино',
  },
  {
    name: 'Французский',
    level: 'A1–B2',
    where: 'Женева',
  },
  {
    name: 'Испанский',
    level: 'A1–B2',
    where: 'EU-проекты',
  },
  {
    name: 'Польский',
    level: 'A1–B2',
    where: 'Аутсорс-компании',
  },
  {
    name: 'Украинский',
    level: 'A1–B2',
    where: 'Поддержка мигрантов',
  },
];

export default function LanguagesPage() {
  return (
    <div className="pt-16 md:pt-20">
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              8 языков для IT и работы в Европе
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {languages.map((language, index) => (
              <motion.div
                key={language.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-neutral-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                  {language.name}
                </h3>
                <div className="space-y-3 mb-6">
                  <div>
                    <p className="text-sm font-medium text-neutral-500 mb-1">
                      Уровень
                    </p>
                    <p className="text-neutral-700">{language.level}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-500 mb-1">
                      Где применяется
                    </p>
                    <p className="text-neutral-700">{language.where}</p>
                  </div>
                </div>
                <Button asChild className="w-full">
                  <Link href="/contact">Записаться</Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


'use client';

import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Базовый',
    price: '€299',
    features: [
      '1 курс на выбор',
      'Доступ к материалам 6 месяцев',
      'Поддержка куратора',
    ],
  },
  {
    name: 'Стандартный',
    price: '€599',
    features: [
      '2 курса на выбор',
      'Доступ к материалам 12 месяцев',
      'Поддержка куратора',
      'Сертификат',
    ],
    popular: true,
  },
  {
    name: 'Премиум',
    price: '€999',
    features: [
      'Неограниченное количество курсов',
      'Пожизненный доступ',
      'Персональный ментор',
      'Сертификат',
      'Помощь с трудоустройством',
    ],
  },
];

export default function PackagesPage() {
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
              Учись и развивайся по удобному плану
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative bg-white border-2 rounded-lg p-6 md:p-8 ${
                  pkg.popular
                    ? 'border-primary shadow-lg scale-105'
                    : 'border-neutral-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Популярный
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                  {pkg.name}
                </h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-neutral-900">
                    {pkg.price}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-neutral-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="w-full"
                  variant={pkg.popular ? 'default' : 'outline'}
                >
                  <Link href="/contact">Выбрать план</Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


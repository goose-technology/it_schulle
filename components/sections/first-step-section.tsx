'use client';

import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const programs = [
  {
    title: 'Стартовать в IT без программирования',
    count: 36,
    gradient: 'from-blue-500 to-cyan-500',
    href: '/courses?filter=no-code',
  },
  {
    title: 'Работать на фрилансе из любой точки мира',
    count: 55,
    gradient: 'from-purple-500 to-pink-500',
    href: '/courses?filter=freelance',
  },
  {
    title: 'Зарабатывать на креативном контенте',
    count: 39,
    gradient: 'from-orange-500 to-red-500',
    href: '/courses?filter=creative',
  },
];

export function FirstStepSection() {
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
            Сделайте первый шаг к жизни вашей мечты
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 p-8 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
            >
              <Link href={program.href}>
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${program.gradient} rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                <div className="relative z-10">
                  <h3 className="text-xl md:text-2xl font-bold text-neutral-900 mb-4">
                    {program.title}
                  </h3>
                  <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-6">
                    {program.count} курсов
                  </div>
                  <Button
                    variant="ghost"
                    className="group-hover:text-primary-600 transition-colors p-0"
                  >
                    Смотреть программы
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/courses">
              Ещё 6 программ
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}


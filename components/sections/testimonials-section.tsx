'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Анна',
    role: 'UX Designer в Берлине',
    text: 'DeutschIT дала мне уверенность и профессию. Через 6 месяцев я получила работу в стартапе в Берлине.',
  },
  {
    name: 'Максим',
    role: 'Frontend Developer, Zürich',
    text: 'После курса React+Next.js я попал на стажировку в Швейцарию. Теперь работаю удалённо на немецкую компанию.',
  },
];

export function TestimonialsSection() {
  const t = useTranslations('testimonials');

  return (
    <section className="py-16 md:py-24 bg-neutral-50">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white p-6 md:p-8 rounded-lg shadow-sm"
            >
              <Quote className="w-8 h-8 text-primary mb-4" />
              <p className="text-neutral-600 mb-6 leading-relaxed">
                {testimonial.text}
              </p>
              <div>
                <p className="font-semibold text-neutral-900">
                  {testimonial.name}
                </p>
                <p className="text-sm text-neutral-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


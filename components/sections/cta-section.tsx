'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useState } from 'react';

export function CTASection() {
  const t = useTranslations('cta');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-4 text-center">
            Поможем решить все вопросы
          </h2>
          <p className="text-lg text-neutral-600 mb-8 text-center">
            Если вы хотите больше узнать о DeutschIT Academy или не знаете, какую программу обучения выбрать, оставьте заявку — и мы перезвоним
          </p>
          <form onSubmit={handleSubmit} className="bg-neutral-50 rounded-2xl p-6 md:p-8 space-y-4">
            <input
              type="text"
              placeholder={t('name')}
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-3 rounded-lg bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
            <input
              type="tel"
              placeholder="Телефон"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full px-4 py-3 rounded-lg bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
            <input
              type="email"
              placeholder={t('email')}
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-3 rounded-lg bg-white border border-neutral-200 text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="agreement"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1 w-4 h-4 text-primary-600 border-neutral-300 rounded focus:ring-primary-500"
                required
              />
              <label htmlFor="agreement" className="text-sm text-neutral-600">
                Я согласен на обработку персональных данных и получение информационных сообщений
              </label>
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white"
              disabled={!agreed}
            >
              Отправить
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}


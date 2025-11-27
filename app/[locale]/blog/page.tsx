'use client';

import { Link } from '@/i18n/routing';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'Как пройти стажировку в Германии без опыта',
    date: '15 ноября 2024',
    excerpt:
      'Практические советы для начинающих специалистов, которые хотят начать карьеру в Европе.',
  },
  {
    title: 'Топ-10 IT-профессий 2025 года',
    date: '10 ноября 2024',
    excerpt:
      'Обзор самых востребованных IT-направлений и навыков, которые будут актуальны в следующем году.',
  },
  {
    title: 'AI + Ecology: будущее зелёных технологий',
    date: '5 ноября 2024',
    excerpt:
      'Как искусственный интеллект помогает решать экологические проблемы и создавать устойчивое будущее.',
  },
  {
    title: 'Как быстро выучить немецкий для IT',
    date: '1 ноября 2024',
    excerpt:
      'Эффективные методы изучения немецкого языка специально для IT-специалистов.',
  },
];

export default function BlogPage() {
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
              Новости, статьи и советы от команды DeutschIT
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-neutral-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center space-x-2 text-sm text-neutral-500 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
                <h2 className="text-xl font-semibold text-neutral-900 mb-3">
                  {post.title}
                </h2>
                <p className="text-neutral-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <Link
                  href="#"
                  className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
                >
                  Читать далее
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


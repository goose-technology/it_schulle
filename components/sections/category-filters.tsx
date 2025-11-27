'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/routing';

const categories = [
  { key: 'popular', label: 'Популярное', href: '/' },
  { key: 'programming', label: 'Программирование', href: '/courses' },
  { key: 'design', label: 'Дизайн', href: '/courses?category=design' },
  { key: 'analytics', label: 'Аналитика', href: '/courses?category=analytics' },
  { key: 'marketing', label: 'Маркетинг', href: '/courses?category=marketing' },
  { key: 'ai', label: 'Нейросети', href: '/courses?category=ai' },
  { key: 'management', label: 'Управление', href: '/courses?category=management' },
  { key: 'finance', label: 'Финансы', href: '/courses?category=finance' },
  { key: 'games', label: 'Создание игр', href: '/courses?category=games' },
  { key: 'media', label: 'Кино и Музыка', href: '/courses?category=media' },
  { key: 'marketplaces', label: 'Маркетплейсы', href: '/courses?category=marketplaces' },
  { key: 'engineering', label: 'Инженерия', href: '/courses?category=engineering' },
  { key: 'languages', label: 'Языки', href: '/languages' },
];

export function CategoryFilters() {
  const [activeCategory, setActiveCategory] = useState('popular');

  return (
    <section className="bg-white py-6 border-b border-neutral-200 sticky top-[73px] md:top-[89px] z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((category) => (
            <Link
              key={category.key}
              href={category.href}
              onClick={() => setActiveCategory(category.key)}
              className={`
                flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all
                ${
                  activeCategory === category.key
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }
              `}
            >
              {category.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}


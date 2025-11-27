'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { Clock, Briefcase, ArrowRight } from 'lucide-react';

const tabs = [
  { key: 'popular', label: 'Часто выбирают' },
  { key: 'beginner', label: 'Войти в IT с нуля' },
  { key: 'skill', label: 'Освоить навык' },
  { key: 'help', label: 'Помогите выбрать' },
];

const courses = [
  {
    id: 1,
    title: 'Python-разработчик',
    duration: '10 месяцев',
    employment: 'Трудоустройство',
    badge: 'Профессия',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Бухгалтер',
    duration: '6 месяцев',
    employment: 'Трудоустройство',
    badge: 'Профессия',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    id: 3,
    title: 'Графический дизайнер',
    duration: '12 месяцев',
    employment: 'Трудоустройство',
    badge: 'Профессия',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 4,
    title: '3D-дженералист',
    duration: '13 месяцев',
    employment: 'Трудоустройство',
    badge: 'Профессия',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    id: 5,
    title: 'Менеджер маркетплейсов',
    duration: '7 месяцев',
    employment: 'Трудоустройство',
    badge: 'Профессия',
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    id: 6,
    title: 'Нейросети: практический курс',
    duration: '3 месяца',
    employment: 'Портфолио',
    badge: 'Навык',
    gradient: 'from-violet-500 to-purple-500',
  },
];

export function CoursesSection() {
  const t = useTranslations('courses');
  const [activeTab, setActiveTab] = useState('popular');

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
            Более 700 программ для карьеры и жизни
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`
                px-6 py-3 rounded-full text-sm md:text-base font-medium transition-all
                ${
                  activeTab === tab.key
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer"
            >
              <Link href={`/courses/${course.id}`}>
                <div className={`h-48 bg-gradient-to-br ${course.gradient} relative`}>
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-neutral-900 px-3 py-1 rounded-full text-xs font-semibold">
                      {course.badge}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-neutral-900 mb-4">
                    {course.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-neutral-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      <span>{course.employment}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full justify-between group"
                  >
                    <span>Подробнее</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


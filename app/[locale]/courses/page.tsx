'use client';

import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { motion } from 'framer-motion';

const courses = [
  {
    title: 'UI/UX + AI Design',
    skills: 'Figma, ChatGPT, UX Research',
    practice: 'Стартапы DACH',
  },
  {
    title: 'Frontend',
    skills: 'React, Next.js, TypeScript',
    practice: 'SaaS и веб-приложения',
  },
  {
    title: 'Backend',
    skills: 'Node.js, Python, AWS',
    practice: 'E-commerce системы',
  },
  {
    title: 'Full Stack',
    skills: 'MERN, DevOps',
    practice: 'Реальные проекты',
  },
  {
    title: 'AI Automation',
    skills: 'GPT, Notion AI, SEO',
    practice: 'Контент и маркетинг',
  },
  {
    title: 'QA Tester',
    skills: 'Selenium, Postman',
    practice: 'FinTech / MedTech',
  },
  {
    title: 'Graphic Design',
    skills: 'Photoshop, Motion, брендинг',
    practice: 'Creative Studios',
  },
];

export default function CoursesPage() {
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
              7 IT-направлений с практикой в Германии и Швейцарии
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-neutral-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                  {course.title}
                </h3>
                <div className="space-y-3 mb-6">
                  <div>
                    <p className="text-sm font-medium text-neutral-500 mb-1">
                      Что изучаем
                    </p>
                    <p className="text-neutral-700">{course.skills}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-500 mb-1">
                      Практика
                    </p>
                    <p className="text-neutral-700">{course.practice}</p>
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


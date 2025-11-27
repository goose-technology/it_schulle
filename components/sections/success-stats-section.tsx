'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stories = [
  {
    name: 'Анна',
    from: 'Студентка',
    to: 'Таргетолог',
    image: '👩‍💼',
  },
  {
    name: 'Дмитрий',
    from: 'Биохимик',
    to: 'Frontend-разработчик',
    image: '👨‍💻',
  },
  {
    name: 'Елена',
    from: 'Инженер',
    to: 'Дизайнер интерьеров',
    image: '👩‍🎨',
  },
  {
    name: 'Максим',
    from: 'Менеджер по продажам',
    to: 'Режиссёр',
    image: '🎬',
  },
];

export function SuccessStatsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextStory = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            85% студентов находят работу в первые 3 месяца после обучения
          </h2>
          <p className="text-lg text-neutral-600">
            Подтверждено исследованием Высшей школы экономики
          </p>
        </motion.div>

        {/* Stories Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
            <motion.div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {stories.map((story, index) => (
                <div
                  key={index}
                  className="min-w-full px-4"
                >
                  <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
                    <div className="text-center">
                      <div className="text-6xl mb-6">{story.image}</div>
                      <div className="text-2xl font-bold text-neutral-900 mb-4">
                        {story.name}
                      </div>
                      <div className="text-lg text-neutral-600 mb-2">
                        <span className="line-through text-neutral-400">
                          {story.from}
                        </span>
                      </div>
                      <div className="text-xl font-semibold text-primary-600">
                        → {story.to}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevStory}
              className="rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex gap-2">
              {stories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentIndex === index
                      ? 'bg-primary-600 w-8'
                      : 'bg-neutral-300'
                  }`}
                  aria-label={`Go to story ${index + 1}`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={nextStory}
              className="rounded-full"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}


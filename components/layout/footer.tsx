'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Linkedin, Instagram } from 'lucide-react';

const navItems = [
  { key: 'home', href: '/' },
  { key: 'courses', href: '/courses' },
  { key: 'tutoring', href: '/tutoring' },
  { key: 'about', href: '/about' },
  { key: 'blog', href: '/blog' },
  { key: 'contact', href: '/contact' },
];

export function Footer() {
  const t = useTranslations('nav');

  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">
              DeutschIT Academy
            </h3>
            <p className="text-neutral-400 mb-4 max-w-md">
              Инновационная онлайн-школа, где технологии, образование и забота
              об окружающей среде объединяются в одну цель: помочь людям и
              планете.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md bg-neutral-800 hover:bg-neutral-700 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md bg-neutral-800 hover:bg-neutral-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-4">Навигация</h4>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2 text-neutral-400">
              <li>📍 Цюрих / Мюнхен / Аугсбург</li>
              <li>
                <a
                  href="mailto:info@deutschit.academy"
                  className="hover:text-white transition-colors"
                >
                  📧 info@deutschit.academy
                </a>
              </li>
              <li>📱 +49 / +41</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-neutral-800 text-center text-sm text-neutral-500">
          <p>© {new Date().getFullYear()} DeutschIT Academy. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}


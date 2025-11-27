'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocale } from 'next-intl';

const navItems = [
  { key: 'home', href: '/' },
  { key: 'courses', href: '/courses' },
  { key: 'tutoring', href: '/tutoring' },
  { key: 'packages', href: '/packages' },
  { key: 'about', href: '/about' },
  { key: 'ecology', href: '/ecology' },
  { key: 'blog', href: '/blog' },
  { key: 'contact', href: '/contact' },
];

const locales = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'de', label: 'DE' },
  { code: 'pl', label: 'PL' },
  { code: 'fr', label: 'FR' },
];

export function Navigation() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const locale = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 text-xl md:text-2xl font-bold text-primary-600"
            onClick={closeMenu}
          >
            <span className="text-primary-600">DeutschIT Academy</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'text-primary bg-primary/10'
                    : 'text-neutral-700 hover:text-primary hover:bg-neutral-50'
                }`}
              >
                {t(item.key)}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="relative group">
              <button
                className="flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium text-neutral-700 hover:text-primary hover:bg-neutral-50 transition-colors"
                aria-label="Change language"
              >
                <Globe className="w-4 h-4" />
                <span>{locale.toUpperCase()}</span>
              </button>
              <div className="absolute right-0 top-full mt-2 w-32 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {locales.map((loc) => (
                  <Link
                    key={loc.code}
                    href={pathname}
                    locale={loc.code}
                    className="block px-4 py-2 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-600 first:rounded-t-md last:rounded-b-md"
                  >
                    {loc.label}
                  </Link>
                ))}
              </div>
            </div>

            <Button asChild>
              <Link href="/contact">{t('cta')}</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-md text-neutral-700 hover:bg-neutral-100"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-neutral-200"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`block px-4 py-3 rounded-md text-base font-medium transition-colors ${
                    pathname === item.href
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-neutral-700 hover:text-primary-600 hover:bg-neutral-50'
                  }`}
                  onClick={closeMenu}
                >
                  {t(item.key)}
                </Link>
              ))}
              <div className="pt-4 border-t border-neutral-200 space-y-2">
                <div className="px-4 py-2">
                  <div className="flex items-center space-x-2 text-sm font-medium text-neutral-700">
                    <Globe className="w-4 h-4" />
                    <span>Язык / Language</span>
                  </div>
                  <div className="mt-2 flex space-x-2">
                    {locales.map((loc) => (
                      <Link
                        key={loc.code}
                        href={pathname}
                        locale={loc.code}
                        className={`px-3 py-1 rounded-md text-sm ${
                          locale === loc.code
                            ? 'bg-primary-600 text-white'
                            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                        }`}
                        onClick={closeMenu}
                      >
                        {loc.label}
                      </Link>
                    ))}
                  </div>
                </div>
                <Button asChild className="w-full">
                  <Link href="/contact" onClick={closeMenu}>
                    {t('cta')}
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}


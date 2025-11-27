import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import './globals.css';
import { PromoBanner } from '@/components/layout/promo-banner';
import { Navigation } from '@/components/layout/navigation';
import { Footer } from '@/components/layout/footer';

const inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter' });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  
  return {
    title: 'DeutschIT Academy | IT-школа с практикой в Европе',
    description:
      'Инновационная онлайн-школа, где технологии, образование и забота об окружающей среде объединяются в одну цель: помочь людям и планете.',
    keywords: [
      'IT курсы',
      'обучение программированию',
      'работа в Германии',
      'работа в Швейцарии',
      'онлайн обучение',
    ],
    openGraph: {
      title: 'DeutschIT Academy',
      description:
        'IT-школа с практикой в Европе. Обучение программированию, дизайну и языкам.',
      type: 'website',
      locale: locale,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.variable}>
      <body className="font-sans antialiased">
        <NextIntlClientProvider messages={messages}>
          <div className="flex min-h-screen flex-col">
            <PromoBanner />
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

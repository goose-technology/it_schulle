# DeutschIT Academy Website

Современный мультиязычный сайт для IT-школы на Next.js 16 с TypeScript и Tailwind CSS.

## 🚀 Технологии

- **Next.js 16** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS v4**
- **shadcn/ui** - компоненты UI
- **Framer Motion** - анимации
- **next-intl** - мультиязычность (RU, EN, DE)
- **Lucide React** - иконки

## 📁 Структура проекта

```
website/
├── app/
│   ├── [locale]/          # Локализованные страницы
│   │   ├── page.tsx       # Главная
│   │   ├── courses/       # Курсы
│   │   ├── languages/     # Языковые курсы
│   │   ├── tutoring/      # Репетиторство
│   │   ├── packages/      # Пакеты
│   │   ├── about/         # О нас
│   │   ├── ecology/       # Экология
│   │   ├── blog/          # Блог
│   │   └── contact/       # Контакты
│   └── layout.tsx         # Root layout
├── components/
│   ├── layout/            # Navigation, Footer
│   ├── sections/          # Секции главной страницы
│   └── ui/                # UI компоненты (shadcn)
├── i18n/                  # Конфигурация i18n
├── messages/              # Переводы (ru.json, en.json, de.json)
└── lib/                   # Утилиты
```

## 🌍 Мультиязычность

Сайт поддерживает 3 языка:
- 🇷🇺 Русский (ru) - по умолчанию
- 🇬🇧 Английский (en)
- 🇩🇪 Немецкий (de)

URL структура: `/{locale}/{page}`

## 🎨 Дизайн

- **Mobile First** подход
- Адаптивный дизайн (320px - 1920px+)
- Современная цветовая палитра
- Плавные анимации
- Оптимизированные изображения

## 🛠️ Установка и запуск

```bash
# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev

# Сборка для production
npm run build

# Запуск production сервера
npm start
```

## 📄 Страницы

- `/` - Главная страница
- `/courses` - IT курсы
- `/languages` - Языковые курсы
- `/tutoring` - Репетиторство 1-на-1
- `/packages` - Пакеты обучения
- `/about` - О нас
- `/ecology` - Экологическая миссия
- `/blog` - Блог
- `/contact` - Контакты

## 🎯 Особенности

- ✅ SSR/SSG для лучшей производительности
- ✅ SEO оптимизация
- ✅ Accessibility (ARIA атрибуты)
- ✅ Оптимизированные изображения
- ✅ Lazy loading
- ✅ Smooth scroll
- ✅ Sticky navigation
- ✅ Mobile menu с анимацией

## 📱 Адаптивность

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## 🔧 Разработка

Проект использует:
- TypeScript strict mode
- ESLint для проверки кода
- Tailwind CSS для стилей
- Framer Motion для анимаций

## 📝 Добавление переводов

Переводы находятся в `messages/{locale}.json`. Для добавления нового перевода:

1. Добавьте ключ в `messages/ru.json`
2. Добавьте перевод в `messages/en.json` и `messages/de.json`
3. Используйте `useTranslations('key')` в компонентах

## 🚀 Деплой

Проект готов к деплою на Vercel:

```bash
vercel
```

Или через GitHub:
1. Push в репозиторий
2. Подключите проект в Vercel
3. Автоматический деплой при каждом push

## 📊 Производительность

- Core Web Vitals оптимизированы
- Code splitting
- Image optimization
- Font optimization
- CSS optimization

## 🎓 Обучение

Сайт создан для DeutschIT Academy - IT-школы с практикой в Германии и Швейцарии.

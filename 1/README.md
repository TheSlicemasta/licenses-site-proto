# CryptoLicence — лендинг на Nuxt 4 (SSR)

Сайт по оформлению криптолицензии в KFZ. Nuxt 4 + Vue 3 + TypeScript, рендеринг
на сервере: поисковик и пользователь сразу получают готовый HTML на нужном языке
и с правильной темой.

Никакой сборки «в один файл»: каждая секция — отдельный Vue-компонент, тексты — в
JSON-словарях, оформление — в одном CSS. Правится руками без риска сломать соседний блок.

## Команды

```bash
cd "/Projects/Site"

pnpm install          # зависимости (уже установлены)
pnpm dev              # разработка: http://localhost:3000
pnpm build            # прод-сборка в .output/
pnpm preview          # посмотреть прод-сборку
pnpm typecheck        # проверка типов (vue-tsc)
```

Запуск прод-сборки:

```bash
node .output/server/index.mjs      # по умолчанию порт 3000
PORT=8080 node .output/server/index.mjs
```

## Структура

```
Site/
├── app/
│   ├── app.vue                       каркас: спрайт иконок, шапка, <main>, футер
│   ├── pages/index.vue               страница: 17 секций + SEO-мета
│   ├── components/
│   │   ├── IconSprite.vue            SVG-спрайт (иконки по id)
│   │   ├── SiteHeader.vue            шапка: меню, бургер, язык, тема
│   │   ├── SiteFooter.vue            футер
│   │   └── sections/                 по компоненту на блок
│   │       ├── HeroSection.vue              1. Hero
│   │       ├── LicensesSection.vue          2. Лицензии
│   │       ├── AudienceSection.vue          3. Кому подходит
│   │       ├── ServicesSection.vue          4. Услуги
│   │       ├── FintechSection.vue           5. Финтех
│   │       ├── PackagesSection.vue          6. Пакеты
│   │       ├── ExtrasSection.vue            7. Доп. услуги
│   │       ├── TaxSection.vue               8. Налоги
│   │       ├── TimelineSection.vue          9. Этапы
│   │       ├── PartnersSection.vue         10. Партнёры
│   │       ├── FaqSection.vue              11. FAQ (аккордеон)
│   │       ├── DifferenceSection.vue       12. Отличия
│   │       ├── CompareSection.vue          13. Сравнение пакетов
│   │       ├── DetailsSection.vue          14. Детали
│   │       ├── FizSection.vue              15. Физлицам
│   │       ├── ChooseSection.vue           16. Что выбрать
│   │       └── ContactSection.vue          17. Форма и контакты
│   ├── composables/
│   │   ├── useI18n.ts                язык: cookie, Accept-Language, t()
│   │   └── useTheme.ts               тема: cookie, переключение
│   ├── middleware/lang.global.ts     /?lang=en → cookie
│   ├── plugins/theme.client.ts       синхронизация темы на клиенте
│   ├── i18n/ru.json                  русские тексты (287 ключей)
│   ├── i18n/en.json                  английские тексты (287 ключей)
│   └── assets/css/main.css           всё оформление, токены тем
├── server/api/lead.post.ts           приём заявки с валидацией
├── public/favicon.svg
├── legacy-static/                    прежняя статическая версия (для сверки)
├── nuxt.config.ts
└── package.json
```

## Как править тексты

Все тексты — в `app/i18n/ru.json` и `app/i18n/en.json`. Ключи плоские и совпадают
один-к-одному; в компонентах они выводятся так: `{{ t('hero.title') }}`.

Правило: меняете текст — меняйте в обоих файлах. Если ключ забыть в одном языке,
подставится русский вариант (фолбэк в `useI18n`), а не пустая строка.

Новый блок текста: добавьте ключ в оба JSON и используйте `t('новый.ключ')`.

Цифры, сроки и проценты — демонстрационные заглушки, их нужно заменить.

## Язык и тема

- Язык: cookie `cl-lang` (`ru` / `en`). Если cookie нет — сервер смотрит
  `Accept-Language`, клиент — `navigator.language`.
- Ссылка `/?lang=en` переключает язык и ставит cookie (middleware), это же
  используется в `hreflang`.
- SSR отдаёт `<html lang="ru">` и переведённые `<title>`/`description` — без
  «прыжка» текста после загрузки JS.
- Тема: cookie `cl-theme` (`light` / `dark`), SSR сразу рисует нужную. Если cookie
  нет, inline-скрипт в `<head>` берёт системную настройку — мигания белым нет.
- Все цвета — в `app/assets/css/main.css`: `:root` (светлая) и
  `html[data-theme="dark"]`.

## Форма заявки

Фронтенд: `app/components/sections/ContactSection.vue` → `POST /api/lead`.
Сервер: `server/api/lead.post.ts`.

- Без настроек форма возвращает `mailto:`-ссылку — клиент открывает почтовый
  клиент с готовым письмом. Работает сразу, бэкенд не нужен.
- Чтобы заявки уходили в CRM/почтовый сервис, задайте переменную окружения:

```bash
NUXT_LEAD_WEBHOOK_URL="https://formspree.io/f/xxxxxxx" node .output/server/index.mjs
```

  Тогда сервер перешлёт JSON туда (10-секундный таймаут, ошибка доставки → 502).
- Адрес для `mailto:` меняется переменной `NUXT_CONTACT_EMAIL`
  (по умолчанию `hello@cryptolicence.kz`) или в `nuxt.config.ts`.
- Валидация: имя обязательно, email по регулярке; ответы 422 при ошибке.
- Ограничение частоты: 5 заявок с одного IP за 10 минут (ответ 429), хранится в
  памяти процесса — для нескольких инстансов замените на Redis.

## SEO

`app/pages/index.vue`: `useSeoMeta` (title, description, OG, Twitter) + `canonical`
и `hreflang` ru/en/x-default. Домен задан константой `siteUrl` — поменяйте на свой.
При смене языка мета-теги пересчитываются на сервере.

## Якоря

У `.section` стоит `scroll-margin-top: calc(var(--header-h) + var(--anchor-gap) - var(--section-pad-y))`:
при переходе по якорю заголовок встаёт ровно на 32px ниже шапки, а не оставляет
пустую полосу. Регулируется переменной `--anchor-gap` в `:root`.

## Что заменить перед публикацией

1. Телефон `+7 700 000 00 00` / `tel:+77000000000` — в `SiteHeader.vue`,
   `SiteFooter.vue`, `ContactSection.vue`.
2. Почта `hello@cryptolicence.kz` — там же и в `nuxt.config.ts`.
3. Домен в `siteUrl` (`app/pages/index.vue`).
4. Цены, сроки, проценты — в `app/i18n/*.json`.
5. `NUXT_LEAD_WEBHOOK_URL` на сервере.

## Примечания

- Требуется Node 20+ (проверено на 26.14.0) и pnpm. Скрипт сборки `esbuild` разрешён
  в `pnpm-workspace.yaml` (`onlyBuiltDependencies`), иначе pnpm 10+ блокирует его.

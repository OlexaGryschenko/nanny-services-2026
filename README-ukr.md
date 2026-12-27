# Nanny.Services

Вебдодаток для пошуку, фільтрації, збереження в обране та бронювання послуг нянь (babysitters).

**Live Demo:** https://nanny-services-2026.vercel.app/

## Основні можливості

- **Головна сторінка (`/`):** hero-блок із кнопкою переходу до каталогу та статистикою.
- **Каталог нянь (`/nannies`):**
  - Завантаження списку нянь з **Firebase Realtime Database**.
  - Пагінація по 3 картки з кнопкою **Load more**.
  - Фільтрація та сортування: за алфавітом (A–Z, Z–A), ціною (менше/більше 10$), популярністю (рейтингом) та показ усіх.
  - Розгортання картки (**Read more**) для перегляду відгуків і кнопки запису на зустріч (**Make an appointment**).
- **Обране (`/favorites`):** захищений маршрут для авторизованих користувачів із фільтрацією збережених карток.
- **Авторизація:** реєстрація та вхід через **Firebase Authentication**, вихід із системи, валідація форм (**React Hook Form + Yup**), перемикання видимості пароля.
- **Бронювання зустрічі:** модальне вікно з вибором часу, валідацією полів і toast-сповіщеннями.
- **Теми оформлення:** перемикач між 3 палітрами (`red`, `blue`, `green`) у хедері зі збереженням вибору в `localStorage`.
- **Адаптивний інтерфейс:** коректне відображення від 320px до десктопа (мобільне бургер-меню, `clamp()` для типографіки та відступів).

## Технології

- **Frontend:** React 19, Vite, React Router DOM
- **Стилі:** CSS Modules, CSS Custom Properties (теми через `data-theme`)
- **Форми та валідація:** React Hook Form, Yup, `@hookform/resolvers`
- **Бекенд / сервіси:** Firebase (Authentication, Realtime Database)
- **UI та утиліти:** `react-icons` (`react-icons/fi`), `react-hot-toast`
- **Деплой:** Vercel

## Архітектура та підхід

Проєкт побудовано з фокусом на **перевикористання компонентів та логіки (reusable building blocks)**:

- **`components/Core/`** — універсальні, незалежні від бізнес-логіки UI-примітиви (наприклад, `Modal`), які можна легко перенести в інший проєкт.
- **`components/Domain/`** — доменні блоки, розбиті за принципом єдиної відповідальності (`Filters`, `NannyCard`, `ThemeSwitcher`, `AuthModal`, `AppointmentModal`).
- **`hooks/` та `utils/`** — уся допоміжна логіка (`useClickOutside`, `useEscapeKey`, `filterNannies`, `calculateAge`, `getAuthErrorMessage`) винесена в ізольовані хуки та чисті функції, не прив'язані до конкретної верстки.
- **CSS Custom Properties** — дизайн-токени (кольори, шрифти, теми) централізовані в `index.css`, що дозволяє швидко змінювати палітру або додавати нові теми без переписування стилів компонентів.

## Структура проєкту

```text
src/
├── assets/          # Зображення (hero.webp)
├── components/
│   ├── Core/        # Базові компоненти (Modal)
│   └── Domain/      # Header, ThemeSwitcher, AuthModal, Filters, NannyCard, AppointmentModal
├── hooks/           # useAuth, useClickOutside, useEscapeKey
├── pages/           # HomePage, NanniesPage, FavoritesPage
├── schemas/         # Yup-схеми валідації
├── services/        # Запити до Firebase
├── utils/           # filterNannies, calculateAge, getAuthErrorMessage
└── index.css        # Глобальні стилі та CSS-змінні тем
```

Локальний запуск
Клонуй репозиторій:

Bash

git clone https://github.com/OlexaGryschenko/nanny-services-2026
cd nanny-services

Встанови залежності:

npm install

Створи файл .env у корені проєкту та додай змінні Firebase:

Code snippet
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_DATABASE_URL=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...

Запусти dev-сервер:
npm run dev

Збірка та деплой
Збірка для продакшену: npm run build

Попередній перегляд збірки: npm run preview

Проєкт задеплоєно на Vercel із налаштованим vercel.json для коректної роботи клієнтських маршрутів.

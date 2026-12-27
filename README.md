# Nanny.Services

A web application for finding, filtering, saving to favorites, and booking babysitter services.

**Live Demo:** https://nanny-services-2026.vercel.app/

## Key Features

- **Home Page (`/`):** Hero section with a call-to-action button navigating to the catalog and platform statistics.
- **Nannies Catalog (`/nannies`):**
  - Fetches nanny listings from **Firebase Realtime Database**.
  - Pagination displaying 3 cards at a time with a **Load more** button.
  - Filtering and sorting: alphabetically (A–Z, Z–A), by hourly rate (less/greater than $10), by popularity (rating), and show all.
  - Expandable cards (**Read more**) displaying user reviews and a booking button (**Make an appointment**).
- **Favorites (`/favorites`):** Protected route for authenticated users with filtering across saved nanny cards.
- **Authentication:** Sign up, log in, and log out via **Firebase Authentication**, form validation (**React Hook Form + Yup**), and password visibility toggle.
- **Appointment Booking:** Modal window with time selection, field validation, and toast notifications.
- **Theme Switching:** Header switcher supporting 3 color palettes (`red`, `blue`, `green`) with selection persisted in `localStorage`.
- **Responsive UI:** Fully adapted from 320px to desktop (mobile burger menu, `clamp()` for fluid typography and spacing).

## Tech Stack

- **Frontend:** React 19, Vite, React Router DOM
- **Styling:** CSS Modules, CSS Custom Properties (theming via `data-theme`)
- **Forms & Validation:** React Hook Form, Yup, `@hookform/resolvers`
- **Backend / Services:** Firebase (Authentication, Realtime Database)
- **UI & Utilities:** `react-icons` (`react-icons/fi`), `react-hot-toast`
- **Deployment:** Vercel

## Architecture & Approach

The project is built with a focus on **reusable components and logic (reusable building blocks)**:

- **`components/Core/`** — Universal, business-logic-agnostic UI primitives (e.g., `Modal`) that can be easily reused across other projects.
- **`components/Domain/`** — Feature-specific blocks structured around the Single Responsibility Principle (`Filters`, `NannyCard`, `ThemeSwitcher`, `AuthModal`, `AppointmentModal`).
- **`hooks/` & `utils/`** — Supporting logic (`useClickOutside`, `useEscapeKey`, `filterNannies`, `calculateAge`, `getAuthErrorMessage`) is extracted into isolated custom hooks and pure functions decoupled from the markup.
- **CSS Custom Properties** — Design tokens (colors, fonts, themes) are centralized in `index.css`, making it easy to switch palettes or add new themes without rewriting component styles.

## Project Structure

```text
src/
├── assets/          # Images (hero.webp)
├── components/
│   ├── Core/        # Base UI components (Modal)
│   └── Domain/      # Header, ThemeSwitcher, AuthModal, Filters, NannyCard, AppointmentModal
├── hooks/           # useAuth, useClickOutside, useEscapeKey
├── pages/           # HomePage, NanniesPage, FavoritesPage
├── schemas/         # Yup validation schemas
├── services/        # Firebase API/queries
├── utils/           # filterNannies, calculateAge, getAuthErrorMessage
└── index.css        # Global styles and CSS theme variables
```

## Local Setup

1. Clone the repository:

```bash
git clone https://github.com/OlexaGryschenko/nanny-services-2026
cd nanny-services-2026
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory and add your Firebase environment variables:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_DATABASE_URL=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

4. Start the development server:

```bash
npm run dev
```

## Build & Deployment

- Production build: `npm run build`
- Preview production build: `npm run preview`
- Deployed on **Vercel** with a configured `vercel.json` to handle client-side routing.

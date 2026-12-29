import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { PrivateRoute } from '@/components/Core/PrivateRoute';
import { Header } from '@/components/Domain/Header/Header';
import { AuthModal } from '@/components/Domain/AuthModal/AuthModal';
import { lazy, Suspense } from 'react';


const HomePage = lazy(() => import('@/pages/HomePage/HomePage'));
const NanniesPage = lazy(() => import('@/pages/NanniesPage/NanniesPage'));
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage/FavoritesPage'));


export const App = () => {
  const [authModal, setAuthModal] = useState({
    isOpen: false,
    mode: 'login',
  });

  const handleOpenAuth = (mode) => {
    setAuthModal({ isOpen: true, mode });
  };

  const handleCloseAuth = () => {
    setAuthModal((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <>
      <Header onOpenAuth={handleOpenAuth} />

      <main>
        <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/nannies" element={<NanniesPage />} />
          <Route
            path="/favorites"
            element={
              <PrivateRoute redirectTo="/">
                <FavoritesPage />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </main>

      <AuthModal
        isOpen={authModal.isOpen}
        mode={authModal.mode}
        onClose={handleCloseAuth}
      />

      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
    </>
  );
};

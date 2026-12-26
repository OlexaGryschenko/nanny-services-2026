import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { PrivateRoute } from '@/components/Core/PrivateRoute';
import { Header } from '@/components/Domain/Header/Header';
import { AuthModal } from '@/components/Domain/AuthModal/AuthModal';
import { HomePage } from '@/pages/HomePage';
import { NanniesPage } from '@/pages/NanniesPage';
import { FavoritesPage } from '@/pages/FavoritesPage';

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

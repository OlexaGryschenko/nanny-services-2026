import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import {
  registerUser,
  loginUser,
  logoutUser,
  subscribeToAuthChanges,
} from '@/services/authService';
import {
  fetchFavoriteIds,
  addFavorite,
  removeFavorite,
} from '@/services/favoritesService';
import { AuthContext } from './authContext';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges(async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const ids = await fetchFavoriteIds(currentUser.uid);
          setFavoriteIds(ids);
        } catch {
          setFavoriteIds([]);
          toast.error('Failed to load favorites.');
        }
      } else {
        setUser(null);
        setFavoriteIds([]);
      }
      setIsAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const register = useCallback(async (name, email, password) => {
    const newUser = await registerUser(name, email, password);
    setUser(newUser);
    return newUser;
  }, []);

  const login = useCallback(async (email, password) => {
    const loggedUser = await loginUser(email, password);
    setUser(loggedUser);
    return loggedUser;
  }, []);

  const logout = useCallback(async () => {
    await logoutUser();
    setUser(null);
    setFavoriteIds([]);
  }, []);

  const toggleFavorite = useCallback(
    async (itemId) => {
      if (!user) return;

      const isCurrentlyFavorite = favoriteIds.includes(itemId);
      const prevIds = favoriteIds;

      // Оптимістичне оновлення UI
      setFavoriteIds((prev) =>
        isCurrentlyFavorite
          ? prev.filter((id) => id !== itemId)
          : [...prev, itemId]
      );

      try {
        if (isCurrentlyFavorite) {
          await removeFavorite(user.uid, itemId);
        } else {
          await addFavorite(user.uid, itemId);
        }
      } catch {
        // Відкат стану при помилці мережі
        setFavoriteIds(prevIds);
        toast.error('Failed to update favorites. Please try again.');
      }
    },
    [user, favoriteIds]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        favoriteIds,
        isAuthLoading,
        register,
        login,
        logout,
        toggleFavorite,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

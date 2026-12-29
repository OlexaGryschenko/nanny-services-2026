import { useState, useEffect, useCallback, useRef } from 'react';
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

  const authRequestIdRef = useRef(0);
  const currentUidRef = useRef(null);
  const favoriteIdsRef = useRef([]);
  const pendingFavoritesRef = useRef(new Set());

  const applyFavoriteIds = useCallback((nextIds) => {
    const resolved =
      typeof nextIds === 'function' ? nextIds(favoriteIdsRef.current) : nextIds;
    favoriteIdsRef.current = resolved;
    setFavoriteIds(resolved);
  }, []);

  useEffect(() => {
    let isActive = true;

    const unsubscribe = subscribeToAuthChanges(async (currentUser) => {
      const requestId = ++authRequestIdRef.current;

      if (currentUser) {
        if (currentUidRef.current !== currentUser.uid) {
          pendingFavoritesRef.current.clear();
          applyFavoriteIds([]);
        }
        currentUidRef.current = currentUser.uid;
        setUser(currentUser);

        try {
          const ids = await fetchFavoriteIds(currentUser.uid);
          if (!isActive || requestId !== authRequestIdRef.current) return;
          applyFavoriteIds(ids);
        } catch {
          if (!isActive || requestId !== authRequestIdRef.current) return;
          applyFavoriteIds([]);
          toast.error('Failed to load favorites.', {
            id: 'load-favorites-error',
          });
        }
      } else {
        currentUidRef.current = null;
        pendingFavoritesRef.current.clear();
        setUser(null);
        applyFavoriteIds([]);
      }

      if (isActive && requestId === authRequestIdRef.current) {
        setIsAuthLoading(false);
      }
    });

    return () => {
      isActive = false;
      authRequestIdRef.current += 1;
      unsubscribe();
    };
  }, [applyFavoriteIds]);

  const register = useCallback(async (name, email, password) => {
    const newUser = await registerUser(name, email, password);
    currentUidRef.current = newUser.uid;
    setUser(newUser);
    return newUser;
  }, []);

  const login = useCallback(async (email, password) => {
    const loggedUser = await loginUser(email, password);
    currentUidRef.current = loggedUser.uid;
    setUser(loggedUser);
    return loggedUser;
  }, []);

  const logout = useCallback(async () => {
    await logoutUser();
    authRequestIdRef.current += 1;
    currentUidRef.current = null;
    pendingFavoritesRef.current.clear();
    setUser(null);
    applyFavoriteIds([]);
  }, [applyFavoriteIds]);

  const toggleFavorite = useCallback(
    async (itemId) => {
      const uid = currentUidRef.current;
      if (!uid || pendingFavoritesRef.current.has(itemId)) return;

      const isCurrentlyFavorite = favoriteIdsRef.current.includes(itemId);
      pendingFavoritesRef.current.add(itemId);

      // Optimistic UI update computed from the latest state ref
      applyFavoriteIds((prev) =>
        isCurrentlyFavorite
          ? prev.filter((id) => id !== itemId)
          : prev.includes(itemId)
            ? prev
            : [...prev, itemId]
      );

      try {
        if (isCurrentlyFavorite) {
          await removeFavorite(uid, itemId);
        } else {
          await addFavorite(uid, itemId);
        }
      } catch {
        // Roll back only this item if the same user is still signed in
        if (currentUidRef.current === uid) {
          applyFavoriteIds((prev) =>
            isCurrentlyFavorite
              ? prev.includes(itemId)
                ? prev
                : [...prev, itemId]
              : prev.filter((id) => id !== itemId)
          );
          toast.error('Failed to update favorites. Please try again.', {
            id: 'update-favorites-error',
          });
        }
      } finally {
        if (currentUidRef.current === uid) {
          pendingFavoritesRef.current.delete(itemId);
        }
      }
    },
    [applyFavoriteIds]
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

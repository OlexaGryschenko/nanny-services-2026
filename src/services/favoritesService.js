import { ref, get, set, remove } from 'firebase/database';
import { db } from '@/services/firebase';

export const fetchFavoriteIds = async (uid) => {
  const snapshot = await get(ref(db, `users/${uid}/favorites`));
  if (!snapshot.exists()) return [];
  return Object.keys(snapshot.val());
};

export const addFavorite = (uid, itemId) => {
  return set(ref(db, `users/${uid}/favorites/${itemId}`), true);
};

export const removeFavorite = (uid, itemId) => {
  return remove(ref(db, `users/${uid}/favorites/${itemId}`));
};

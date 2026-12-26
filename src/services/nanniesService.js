import { ref, get } from 'firebase/database';
import { db } from '@/services/firebase';

export const fetchNannies = async () => {
  const snapshot = await get(ref(db, 'nannies'));
  if (!snapshot.exists()) return [];

  const data = snapshot.val();

  return Object.entries(data).map(([id, nanny]) => ({
    id,
    ...nanny,
  }));
};

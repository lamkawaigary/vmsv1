'use client';

import { useEffect, useState } from 'react';
import { firebaseApp } from '@/lib/firebase';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

/**
 * Returns true when a simple Firestore read succeeds, false on error/offline.
 * Updates on browser online/offline events.
 */
export function useDatabaseConnection() {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    let active = true;

    const check = async () => {
      if (typeof window === 'undefined') return;
      try {
        const db = getFirestore(firebaseApp);
        // Reading a non-sensitive doc; success indicates connectivity even if it doesn't exist.
        await getDoc(doc(db, 'status', 'health'));
        if (!active) return;
        setConnected(true);
      } catch (e) {
        if (!active) return;
        setConnected(false);
      }
    };

    check();
    const onOnline = () => check();
    const onOffline = () => setConnected(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      active = false;
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return connected;
}
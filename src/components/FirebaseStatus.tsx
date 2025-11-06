'use client';

import { useEffect, useState } from "react";
import { firebaseApp } from "../lib/firebase";

export default function FirebaseStatus() {
  const name = firebaseApp.name;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "(unset)";
  const measurementId = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "(unset)";
  const [analyticsReady, setAnalyticsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function initAnalytics() {
      if (typeof window === "undefined") return;
      if (!process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID) return;
      try {
        const { getAnalytics } = await import("firebase/analytics");
        getAnalytics(firebaseApp);
        if (!cancelled) setAnalyticsReady(true);
      } catch (e) {
        // noop: analytics not supported or blocked
      }
    }
    initAnalytics();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mt-6 rounded-lg border border-black/10 dark:border-white/20 p-4 text-sm text-zinc-700 dark:text-zinc-300">
      <div>Firebase App: <span className="font-medium">{name}</span></div>
      <div>Project ID: <span className="font-mono">{projectId}</span></div>
      <div>Measurement ID: <span className="font-mono">{measurementId}</span></div>
      <div>Analytics: <span className={analyticsReady ? "text-green-600" : "text-zinc-500"}>{analyticsReady ? "active" : "inactive"}</span></div>
    </div>
  );
}
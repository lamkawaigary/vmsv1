'use client';

import { firebaseApp } from "../lib/firebase";

export default function FirebaseStatus() {
  const name = firebaseApp.name;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "(unset)";

  return (
    <div className="mt-6 rounded-lg border border-black/10 dark:border-white/20 p-4 text-sm text-zinc-700 dark:text-zinc-300">
      <div>Firebase App: <span className="font-medium">{name}</span></div>
      <div>Project ID: <span className="font-mono">{projectId}</span></div>
    </div>
  );
}
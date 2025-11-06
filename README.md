This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Project Overview

This app uses the App Router (`src/app`) and includes Tailwind CSS (via `@import "tailwindcss"` in `globals.css`). Firebase is configured for client-side usage (Auth/Firestore/Storage) through `src/lib/firebase.ts` and environment variables in `.env.local`.

If you prefer to use plain CSS only, you can remove Tailwind later by uninstalling `tailwindcss` and `@tailwindcss/postcss`, removing `postcss.config.mjs`, and deleting the Tailwind directives from `src/app/globals.css`.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Firebase Setup

1. Create a Firebase project at https://console.firebase.google.com.
2. Add a Web App to get your config keys.
3. Copy the keys into `.env.local` using these variables:

```
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

4. The Firebase client initializes from `src/lib/firebase.ts`. A simple status widget is rendered by `src/components/FirebaseStatus.tsx` and mounted on `src/app/page.tsx`.

## GitHub Sync

1. Initialize git (already done):

```bash
git status
```

2. Create a new GitHub repository (recommended name: `vmsv1`).
3. Add the remote and push:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Recommended steps:
- Import your GitHub repo into Vercel (New Project → GitHub).
- Framework preset: `Next.js`.
- Add the same environment variables from `.env.local` in Vercel Project Settings → Environment Variables.
- Deploy; Vercel will build and host the app with server-side rendering.

## Using Firebase with Vercel

- Client SDK: Use `firebase` from within client components (as shown). Avoid server-side Firebase Admin unless you configure a secure server runtime.
- Authentication: Use Firebase Auth in client components or Next.js Route Handlers with care. For SSR, consider using session tokens.
- Firestore/Storage: Access via client SDK; secure with Firestore/Storage Security Rules.

## Optional: Firebase Hosting

For full SSR Next.js apps, prefer Vercel hosting. Firebase Hosting is excellent for static sites or as a CDN for static assets. This project supports static export so you can deploy to Firebase Hosting.

### Firebase Hosting (static export)

1. Install the CLI (once):

```bash
npm install -g firebase-tools
```

2. Login (opens browser):

```bash
firebase login
# or if terminal cannot open a browser
firebase login --no-localhost
```

3. Ensure project is set to `visitor-easy` (configured in `.firebaserc`).

4. Build static export (generates `out/`):

```bash
npm run build
```

5. Configure hosting site (skip if already exists):

```bash
firebase hosting:sites:create vmsv1
```

6. Deploy to the `vmsv1` site:

```bash
firebase deploy --only hosting:vmsv1
```

The hosting config lives in `firebase.json` and deploys the static export from `out/`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Resources

- [Next.js Documentation](https://nextjs.org/docs/app/building-your-application)
- [Firebase Web SDK](https://firebase.google.com/docs/web/setup)
- [Vercel + Next.js guide](https://vercel.com/docs/frameworks/nextjs)

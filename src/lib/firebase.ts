import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Check if all necessary Firebase config values are present.
// Using `!!` to ensure it's a boolean.
export const isFirebaseConfigured = !!(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.storageBucket &&
  firebaseConfig.messagingSenderId &&
  firebaseConfig.appId
);

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;

if (isFirebaseConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} else {
  // To avoid crashes when Firebase is not configured, we create dummy objects.
  // The isFirebaseConfigured flag should be used to guard features.
  if (typeof window !== 'undefined') {
    console.error(
`
********************************************************************************
[FIREBASE NOT CONFIGURED]
Client-side Firebase configuration is missing or incomplete.
Features like login, registration, and database access will not work.

SOLUTION:
1. Go to your Firebase project settings > General tab.
2. Under "Your apps", find your web app and look for the SDK setup and configuration.
3. Select the "Config" option to see your keys.
4. Copy these keys into your .env file with the 'NEXT_PUBLIC_' prefix.
   (e.g., NEXT_PUBLIC_FIREBASE_API_KEY="...")
5. Restart your development server.
********************************************************************************
`
    );
  }
  app = {} as FirebaseApp;
  auth = {} as Auth;
  db = {} as Firestore;
}

export { app, auth, db };

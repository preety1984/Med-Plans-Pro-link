
import admin from 'firebase-admin';
import type { App } from 'firebase-admin/app';

let app: App;

if (!admin.apps.length) {
  try {
    // Ensure environment variables are correctly set in your deployment environment
    // For local development, you might use a service account JSON file
    const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (!process.env.FIREBASE_ADMIN_CLIENT_EMAIL || !privateKey || !process.env.FIREBASE_ADMIN_PROJECT_ID) {
        console.warn("Firebase Admin SDK environment variables are not fully set. Some backend features might not work.");
        // Proceed with default initialization if possible, or handle the error appropriately
        // For Genkit local dev, it might pick up application default credentials.
    }
    
    app = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
        clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
        privateKey: privateKey,
      }),
      // databaseURL: `https://${process.env.FIREBASE_ADMIN_PROJECT_ID}.firebaseio.com` // If using Realtime Database
    });
  } catch (error) {
    console.error('Firebase Admin SDK initialization error:', error);
    // If default app exists (e.g. initialized by Firebase Hosting/Functions environment)
    if (admin.apps.length > 0) {
        app = admin.app();
    } else {
        // Fallback or throw error if critical
        // For now, let it proceed, Genkit might handle it or features will fail gracefully.
    }
  }
} else {
  app = admin.app();
}

export const adminDb = admin.firestore();
export const adminAuth = admin.auth();
export default app;

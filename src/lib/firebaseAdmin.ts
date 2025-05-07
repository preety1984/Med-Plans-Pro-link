
import admin from 'firebase-admin';
import type { App } from 'firebase-admin/app';
import type { Firestore } from 'firebase-admin/firestore';
import type { Auth } from 'firebase-admin/auth';

let app: App;

if (!admin.apps.length) {
  const serviceAccountCredentials = {
    projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  };

  const hasServiceAccount = 
    serviceAccountCredentials.projectId &&
    serviceAccountCredentials.clientEmail &&
    serviceAccountCredentials.privateKey;

  if (hasServiceAccount) {
    try {
      console.log("Attempting Firebase Admin SDK initialization with explicit service account credentials.");
      app = admin.initializeApp({
        credential: admin.credential.cert(serviceAccountCredentials),
      });
      console.log("Firebase Admin SDK initialized successfully with service account.");
    } catch (e: any) {
      console.error("Firebase Admin SDK initialization with service account failed:", e.message);
      // Fallback to ADC if service account init fails despite vars being present
      try {
        console.warn("Attempting Firebase Admin SDK initialization with ADC as fallback.");
        app = admin.initializeApp();
        console.log("Firebase Admin SDK initialized successfully with ADC after service account failure.");
      } catch (adcError: any) {
        console.error("Firebase Admin SDK initialization with ADC also failed:", adcError.message);
        throw new Error(`CRITICAL: Firebase Admin SDK failed to initialize. Service Account Error: ${e.message}, ADC Error: ${adcError.message}`);
      }
    }
  } else {
    // Try to initialize with Application Default Credentials if service account vars are not set
    try {
      console.warn(
        "Firebase Admin SDK service account environment variables (FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY) " +
        "are not fully set or are invalid. Attempting to initialize with Application Default Credentials (ADC)."
      );
      app = admin.initializeApp();
      console.log("Firebase Admin SDK initialized successfully with ADC.");
    } catch (e: any) {
      console.error("Firebase Admin SDK initialization with ADC failed:", e.message);
      throw new Error(`CRITICAL: Firebase Admin SDK failed to initialize with ADC: ${e.message}`);
    }
  }
} else {
  console.log("Firebase Admin SDK already initialized. Using existing default app.");
  app = admin.app(); // Use the already initialized default app
}

if (!app) {
  // This state should ideally not be reached if the logic above is sound.
  const criticalError = new Error("CRITICAL: Firebase Admin App instance is null or undefined after initialization attempts. This should not happen.");
  console.error(criticalError.message);
  throw criticalError;
}

const adminDb: Firestore = admin.firestore(app);
const adminAuth: Auth = admin.auth(app);

export { adminDb, adminAuth };
export default app;

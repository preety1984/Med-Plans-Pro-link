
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
      console.log("Firebase Admin: Attempting initialization with explicit service account credentials from environment variables.");
      app = admin.initializeApp({
        credential: admin.credential.cert(serviceAccountCredentials),
      });
      console.log("Firebase Admin: Successfully initialized with explicit service account credentials.");
    } catch (e: any) {
      console.error("Firebase Admin: Initialization with explicit service account credentials FAILED:", e.message);
      console.warn("Firebase Admin: Falling back to Application Default Credentials (ADC).");
      try {
        app = admin.initializeApp();
        console.log("Firebase Admin: Successfully initialized with ADC as fallback.");
      } catch (adcError: any) {
        console.error("Firebase Admin: ADC initialization FAILED as fallback:", adcError.message);
        throw new Error(`CRITICAL: Firebase Admin SDK failed to initialize. Service Account Error: ${e.message}, ADC Error: ${adcError.message}`);
      }
    }
  } else {
    console.warn(
      "Firebase Admin: Explicit service account environment variables (FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY) " +
      "are not fully set. Attempting to initialize with Application Default Credentials (ADC)."
    );
    try {
      app = admin.initializeApp();
      console.log("Firebase Admin: Successfully initialized with ADC.");
    } catch (e: any) {
      console.error("Firebase Admin: ADC initialization FAILED. Ensure ADC are configured correctly for your environment (e.g., `gcloud auth application-default login` locally, or runtime service account in cloud). Error:", e.message);
      throw new Error(`CRITICAL: Firebase Admin SDK failed to initialize with ADC: ${e.message}`);
    }
  }
} else {
  console.log("Firebase Admin: SDK already initialized. Using existing default app.");
  app = admin.app(); // Use the already initialized default app
}

if (!app) {
  // This state should ideally not be reached if the logic above is sound.
  const criticalError = new Error("CRITICAL: Firebase Admin App instance is null or undefined after initialization attempts. This indicates a flaw in the initialization sequence.");
  console.error(criticalError.message);
  throw criticalError;
}

const adminDb: Firestore = admin.firestore(app);
const adminAuth: Auth = admin.auth(app);

export { adminDb, adminAuth };
export default app;


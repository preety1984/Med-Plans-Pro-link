
import admin from 'firebase-admin';
import type { App } from 'firebase-admin/app';
// Importing Firestore and Auth types for clarity, though not strictly necessary for this fix
import type { Firestore } from 'firebase-admin/firestore';
import type { Auth } from 'firebase-admin/auth';

let app: App;

if (!admin.apps.length) {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n');

  try {
    if (projectId && clientEmail && privateKey) {
      // Attempt to initialize with explicit service account credentials
      // console.log("Attempting to initialize Firebase Admin SDK with explicit service account credentials.");
      app = admin.initializeApp({
        credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
      });
      // console.log("Firebase Admin SDK initialized successfully with service account.");
    } else {
      // Service account environment variables are not fully set
      console.warn(
        "Firebase Admin SDK service account environment variables (FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY) " +
        "are not fully set or are invalid. Attempting to initialize with Application Default Credentials (ADC). " +
        "This is expected in Google Cloud environments (e.g., Cloud Run, Cloud Functions) " +
        "or if `gcloud auth application-default login` has been run locally. " +
        "If ADC are not available, Firebase Admin features will fail."
      );
      // Attempt to initialize with Application Default Credentials.
      // This will search for credentials in standard locations (e.g., GOOGLE_APPLICATION_CREDENTIALS env var, gcloud config).
      app = admin.initializeApp(); 
      // console.log("Firebase Admin SDK initialized successfully with ADC (if available).");
    }
  } catch (error:any) {
    console.error('Firebase Admin SDK initialization failed:', error.message);
    // If an error occurs during initializeApp, and there are still no apps registered with 'admin',
    // it means initialization truly failed.
    if (admin.apps.length) {
        // This case is unlikely if initializeApp() itself threw, but as a fallback.
        app = admin.app();
    } else {
        console.error("CRITICAL: Firebase Admin SDK could not be initialized. Firebase Admin operations will likely fail. Ensure your environment is configured with valid Firebase Admin credentials (service account or ADC).");
        // 'app' will remain undefined here. Subsequent calls to admin.firestore() will throw.
    }
  }
} else {
  // An app is already initialized (e.g., by a previous import or another part of the system)
  // console.log("Firebase Admin SDK already initialized. Using existing default app.");
  app = admin.app();
}

// Export Firestore and Auth services.
// These will rely on 'admin' having a successfully initialized default app.
// If 'app' failed to initialize in all attempts above, these lines will throw
// the "default Firebase app does not exist" error, which is the behavior reported by the user.
// The fix above aims to ensure 'initializeApp' is robustly attempted.
export const adminDb: Firestore = admin.firestore();
export const adminAuth: Auth = admin.auth();

// Export the app instance. It might be undefined if all initialization attempts failed and no app existed.
// Consumers should ideally check for this, but for now, the direct service exports are common.
export default app!;

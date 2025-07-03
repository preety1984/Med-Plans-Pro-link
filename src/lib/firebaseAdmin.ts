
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
  
  // Diagnostic logging
  console.log("--- Firebase Admin Initialization ---");
  console.log(`- Project ID provided: ${!!serviceAccountCredentials.projectId}`);
  console.log(`- Client Email provided: ${!!serviceAccountCredentials.clientEmail}`);
  console.log(`- Private Key provided: ${!!serviceAccountCredentials.privateKey}`);


  const hasServiceAccount = 
    serviceAccountCredentials.projectId &&
    serviceAccountCredentials.clientEmail &&
    serviceAccountCredentials.privateKey;

  if (hasServiceAccount) {
    console.log("Firebase Admin: Attempting initialization with explicit service account credentials from environment variables.");
    try {
      app = admin.initializeApp({
        credential: admin.credential.cert(serviceAccountCredentials),
      });
      console.log("Firebase Admin: Successfully initialized with explicit service account credentials.");
    } catch (e: any) {
      const errorMessage = "Firebase Admin: Initialization with explicit service account credentials FAILED. " +
                           "Please check that FIREBASE_ADMIN_* environment variables are correct and the service account is enabled. " +
                           `Original error: ${e.message}`;
      console.error(errorMessage);
      throw new Error(errorMessage);
    }
  } else {
    console.log(
      "Firebase Admin: Explicit service account environment variables not found. " +
      "Attempting to initialize with Application Default Credentials (ADC)."
    );
    try {
      app = admin.initializeApp();
      console.log("Firebase Admin: Successfully initialized with ADC.");
    } catch (e: any)
    {
      const errorMessage = "Firebase Admin: ADC initialization FAILED. " +
                           "Ensure ADC are configured correctly for your environment (e.g., `gcloud auth application-default login` locally, or service account in cloud). " +
                           `Original error: ${e.message}`;
      console.error(errorMessage);
      throw new Error(errorMessage);
    }
  }
} else {
  console.log("Firebase Admin: SDK already initialized. Using existing default app.");
  app = admin.app(); // Use the already initialized default app
}

const adminDb: Firestore = admin.firestore(app);
const adminAuth: Auth = admin.auth(app);

export { adminDb, adminAuth };
export default app;

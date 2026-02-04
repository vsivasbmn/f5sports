import * as admin from 'firebase-admin';

export function initFirebaseAdmin() {
  if (admin.apps && admin.apps.length) return admin.app();

  // Prefer GOOGLE_APPLICATION_CREDENTIALS env var (path to JSON file) if present
  // Otherwise, accept FIREBASE_SERVICE_ACCOUNT (JSON string) as a fallback for local dev
  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT;
  let credential: any | undefined;

  if (serviceAccountJson) {
    try {
      const parsed = JSON.parse(serviceAccountJson);
      credential = admin.credential.cert(parsed as any);
    } catch (e) {
      console.warn('Could not parse FIREBASE_SERVICE_ACCOUNT, falling back to application default credentials');
    }
  }

  const app = admin.initializeApp({
    credential: credential || admin.credential.applicationDefault(),
  });
  return app;
}

export { admin };

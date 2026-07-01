import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC79rqHStvNmYz6AijuyW-ufdE3-x5sdVs",
  authDomain: "drivenow-17db2.firebaseapp.com",
  projectId: "drivenow-17db2",
  storageBucket: "drivenow-17db2.firebasestorage.app",
  messagingSenderId: "423683584066",
  appId: "1:423683584066:web:452ce4335278d905d83ddb",
};

// Check if config exists to determine if we should use real Firebase or local fallback
export const hasFirebaseConfig = !!firebaseConfig.apiKey;

let app: FirebaseApp | undefined;
let auth: Auth | undefined;
let db: Firestore | undefined;

if (hasFirebaseConfig) {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  auth = getAuth(app);
  db = getFirestore(app);
}

export { app, auth, db };

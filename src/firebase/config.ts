import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut as firebaseSignOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCrjb0ccbPH0FEbnfbhWj7u67WCofUOuuU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "eternal-a7aac.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "eternal-a7aac",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "eternal-a7aac.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "584508832186",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:584508832186:web:8c353f77c9adf4e94e0583",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: any) {
    if (error?.code !== "auth/popup-closed-by-user") throw error;
    return null;
  }
}

export async function logOut() {
  await firebaseSignOut(auth);
}
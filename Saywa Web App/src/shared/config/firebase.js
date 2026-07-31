import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getEnv } from '@/shared/lib/env';

const firebaseConfig = {
  apiKey: getEnv("FIREBASE_API_KEY") || "AIzaSyBL5dpky0Jt8PcSiurIkV-8ovhD9bOUB2Q",
  authDomain:
    getEnv("FIREBASE_AUTH_DOMAIN") || "all-black-limo-72492.firebaseapp.com",
  projectId: getEnv("FIREBASE_PROJECT_ID") || "all-black-limo-72492",
  storageBucket:
    getEnv("FIREBASE_STORAGE_BUCKET") ||
    "all-black-limo-72492.firebasestorage.app",
  messagingSenderId:
    getEnv("FIREBASE_MESSAGING_SENDER_ID") || "92365653998",
  appId:
    getEnv("FIREBASE_APP_ID") || "1:92365653998:web:fa27e24bc24a2e6dbc70ff",
  measurementId: getEnv("FIREBASE_MEASUREMENT_ID") || "G-6VPF3LZYW7",
};

const app = initializeApp(firebaseConfig);
getAnalytics(app);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export const signInWithGoogle = () => {
  signInWithPopup(auth, provider)
    .then((result) => {
      sessionStorage.setItem("email", result.user.email);
      sessionStorage.setItem("displayName", result.user.displayName);
      sessionStorage.setItem("photoURL", result.user.photoURL);
    })
    .catch(() => {});
};

/**
 * Dual-read env helper for CRA (process.env.REACT_APP_*) and Vite
 * (import.meta.env.VITE_* / REACT_APP_*).
 *
 * Usage: getEnv("STRIPE_KEY") → REACT_APP_STRIPE_KEY or VITE_STRIPE_KEY
 */
const CRA_ENV = {
  BASE_URL: process.env.REACT_APP_BASE_URL || process.env.VITE_BASE_URL,
  API_KEY: process.env.REACT_APP_API_KEY || process.env.VITE_API_KEY,
  STRIPE_KEY: process.env.REACT_APP_STRIPE_KEY || process.env.VITE_STRIPE_KEY,
  GOOGLE_MAPS_API_KEY:
    process.env.REACT_APP_GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY,
  URL: process.env.REACT_APP_URL || process.env.VITE_URL,
  FIREBASE_API_KEY:
    process.env.REACT_APP_FIREBASE_API_KEY || process.env.VITE_FIREBASE_API_KEY,
  FIREBASE_AUTH_DOMAIN:
    process.env.REACT_APP_FIREBASE_AUTH_DOMAIN ||
    process.env.VITE_FIREBASE_AUTH_DOMAIN,
  FIREBASE_PROJECT_ID:
    process.env.REACT_APP_FIREBASE_PROJECT_ID ||
    process.env.VITE_FIREBASE_PROJECT_ID,
  FIREBASE_STORAGE_BUCKET:
    process.env.REACT_APP_FIREBASE_STORAGE_BUCKET ||
    process.env.VITE_FIREBASE_STORAGE_BUCKET,
  FIREBASE_MESSAGING_SENDER_ID:
    process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID ||
    process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  FIREBASE_APP_ID:
    process.env.REACT_APP_FIREBASE_APP_ID || process.env.VITE_FIREBASE_APP_ID,
  FIREBASE_MEASUREMENT_ID:
    process.env.REACT_APP_FIREBASE_MEASUREMENT_ID ||
    process.env.VITE_FIREBASE_MEASUREMENT_ID,
  GOOGLE_CLIENT_ID:
    process.env.REACT_APP_GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID,
};

export const getEnv = (key) => {
  let viteEnv;
  try {
    viteEnv =
      typeof import.meta !== "undefined" && import.meta.env
        ? import.meta.env
        : undefined;
  } catch (_) {
    viteEnv = undefined;
  }

  return (
    viteEnv?.[`VITE_${key}`] ??
    viteEnv?.[`REACT_APP_${key}`] ??
    CRA_ENV[key]
  );
};

export default getEnv;

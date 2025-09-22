// Import the functions you need from the SDKs you need
// Make sure to add these to your importmap in index.html
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// TODO: Add your Firebase project configuration here
// It's highly recommended to use environment variables for this.
// These process.env variables will need to be configured in your build environment (e.g., Vite, Create React App).
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get references to the services you need
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

console.log("Firebase services are ready to be connected.");

/**
 * HOW TO USE:
 * 1. Create a Firebase project at https://console.firebase.google.com/
 * 2. Find your project's configuration object in Project Settings > General.
 * 3. Set up environment variables for your project's configuration keys.
 *    For local development, you can create a `.env.local` file in the project root:
 *    REACT_APP_FIREBASE_API_KEY=your_api_key
 *    REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
 *    ...etc.
 * 4. Import the exported services (db, auth, storage) into your `services/api.ts` file
 *    and replace the placeholder functions with real Firebase calls.
 *    e.g., import { db } from './firebase';
 *          import { collection, getDocs } from 'firebase/firestore';
 *
 *          export const fetchAllProperties = async () => {
 *              const querySnapshot = await getDocs(collection(db, "properties"));
 *              // ... process snapshot and return data
 *          }
 */

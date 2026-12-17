import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDLWX5a3M7WtLuDUkwTtmrFld4aQd-L7CI',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'my-portfolio-76b93.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'my-portfolio-76b93',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'my-portfolio-76b93.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '61832029978',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:61832029978:web:0504d2890092a77b98aea3',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-7LZCLWVR2D',
};

const app: FirebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);
const storage: FirebaseStorage = getStorage(app);

export { app, auth, db, storage };

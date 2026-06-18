import { initializeApp } from 'firebase/app';
import { getFirestore, enableMultiTabIndexedDbPersistence } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Use dynamic import or conditionally load config if you prefer
import firebaseUrlJson from '../../firebase-applet-config.json';

export const app = initializeApp(firebaseUrlJson);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Enable offline persistence (caching)
enableMultiTabIndexedDbPersistence(db).catch((err) => {
  if (err.code === 'failed-precondition') {
    // Multiple tabs open, persistence can only be enabled in one tab at a a time.
    console.warn('Firebase persistence failed precondition.');
  } else if (err.code === 'unimplemented') {
    // The current browser does not support all of the features required to enable persistence
    console.warn('Firebase persistence un-implemented in this browser.');
  }
});

import { initializeApp } from 'firebase/app';
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// =========================================================================
// FIREBASE LIVE CONFIGURATION (sekani-kindergarten)
// =========================================================================
const firebaseConfig = {
  apiKey: 'AIzaSyCqFTvrT_PO2JCmoRI68BsLJrmu7DIetvo',
  authDomain: 'sekani-kindergarten.firebaseapp.com',
  projectId: 'sekani-kindergarten',
  storageBucket: 'sekani-kindergarten.firebasestorage.app',
  messagingSenderId: '866351687887',
  appId: '1:866351687887:web:00716bfefe76a18c6f2fba',
  measurementId: 'G-3306V27DSX',
};

let db = null;
let auth = null;

try {
  const firebaseApp = initializeApp(firebaseConfig);
  db = initializeFirestore(firebaseApp, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager(),
    }),
  });
  auth = getAuth(firebaseApp);
} catch (err) {
  console.warn('Firebase initialization fallback to local mode:', err);
}

export { db, auth };

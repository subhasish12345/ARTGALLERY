
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';


const firebaseConfig = {
  "projectId": "artvista-d6uxn",
  "appId": "1:877089573469:web:9d3410842b9b84c81b5bb4",
  "storageBucket": "artvista-d6uxn.firebasestorage.app",
  "apiKey": "AIzaSyCaLJTnL8iEQguycagom_RqOWZLLJz_Kn4",
  "authDomain": "artvista-d6uxn.firebaseapp.com",
  "messagingSenderId": "877089573469"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

export { auth, app, db, storage, googleProvider };

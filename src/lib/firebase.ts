
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: "artvista-d6uxn",
  appId: "1:877089573469:web:9d3410842b9b84c81b5bb4",
  storageBucket: "artvista-d6uxn.firebasestorage.app",
  apiKey: "AIzaSyCaLJTnL8iEQguycagom_RqOWZLLJz_Kn4",
  authDomain: "artvista-d6uxn.firebaseapp.com",
  messagingSenderId: "877089573469",
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
}

const auth = getAuth(app);

export { auth, app };

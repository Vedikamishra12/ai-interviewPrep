import { getAuth , GoogleAuthProvider} from "firebase/auth";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "prepwise-ai-168c4.firebaseapp.com",
  projectId: "prepwise-ai-168c4",
  storageBucket: "prepwise-ai-168c4.firebasestorage.app",
  messagingSenderId: "140954401478",
  appId: "1:140954401478:web:dba994b6161eed7ce275c7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };
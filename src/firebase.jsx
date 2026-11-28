// For Firebase JS SDK v7.20.0 and later, measurementId is optional
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyA_WeZMh9270Xlev2wCeUFTuDo6QHs_ZWM",
  authDomain: "clone-44dd4.firebaseapp.com",
  projectId: "clone-44dd4",
  storageBucket: "clone-44dd4.firebasestorage.app",
  messagingSenderId: "602295134788",
  appId: "1:602295134788:web:e980516ce074ae65c2ea11",
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };

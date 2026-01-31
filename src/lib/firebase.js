import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyA0-ggEzOj4hO-c43FDBYSwCRUh_5pq8p4",
    authDomain: "skillverify-60bfc.firebaseapp.com",
    projectId: "skillverify-60bfc",
    storageBucket: "skillverify-60bfc.firebasestorage.app",
    messagingSenderId: "170455458421",
    appId: "1:170455458421:web:1d7c3d1ee6f46402368e3c",
    measurementId: "G-9G6E35V9QT"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;

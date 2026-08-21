// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "nitinportfolio-a5283.firebaseapp.com",
  projectId: "nitinportfolio-a5283",
  storageBucket: "nitinportfolio-a5283.firebasestorage.app",
  messagingSenderId: "763139015393",
  appId: "1:763139015393:web:4e856fbf42d18f47a22da0",
  measurementId: "G-0V8T78L28W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
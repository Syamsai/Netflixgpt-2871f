// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDG1Eh1G3zs7jEpilyHqhB8QMEVRrC4_Kw",
  authDomain: "netflixgpt-2871f.firebaseapp.com",
  projectId: "netflixgpt-2871f",
  storageBucket: "netflixgpt-2871f.firebasestorage.app",
  messagingSenderId: "592987398359",
  appId: "1:592987398359:web:d1c857a5a5eb0173039092",
  measurementId: "G-YG7CK5PNE5",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();

import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// import { getMessaging } from "firebase/messaging";

// IMPORTANT: Replace with your actual Firebase project configuration.
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "chikkscafe-XXXXX.firebaseapp.com",
  projectId: "chikkscafe-XXXXX",
  storageBucket: "chikkscafe-XXXXX.appspot.com",
  messagingSenderId: "XXXXXXXXXXXX",
  appId: "1:XXXXXXXXXXXX:web:XXXXXXXXXXXXXXXXXXXXXX",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

// To enable FCM, uncomment the following lines and the import above.
// let messaging;
// if (typeof window !== "undefined") {
//   messaging = getMessaging(app);
// }
// export { db, messaging };

export { db };

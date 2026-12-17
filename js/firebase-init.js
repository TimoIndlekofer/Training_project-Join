// #region IMPORTS

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInAnonymously,
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";

// #endregion

// #region CONFIG

const firebaseConfig = {
  apiKey: "AIzaSyC-2mG81kM3JMEcT0UHo58mrRllqoqEUV4",
  authDomain: "training-project-join.firebaseapp.com",
  databaseURL: "https://training-project-join-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "training-project-join",
  storageBucket: "training-project-join.firebasestorage.app",
  messagingSenderId: "34566492154",
  appId: "1:34566492154:web:03fe5856ded172dbe35e43"
};

// #endregion

// #region INIT + WINDOW EXPORTS

const app = initializeApp(firebaseConfig);
window.auth = getAuth(app);
window.createUserWithEmailAndPassword = createUserWithEmailAndPassword;
window.signInWithEmailAndPassword = signInWithEmailAndPassword;
window.signInAnonymously = signInAnonymously;
window.onAuthStateChanged = onAuthStateChanged;
window.signOut = signOut;
window.firebaseUrl =
  "https://training-project-join-default-rtdb.europe-west1.firebasedatabase.app";

// #endregion

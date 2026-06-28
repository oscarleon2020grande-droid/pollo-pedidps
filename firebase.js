// firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDueoqoA2kIhato8w5htIlzDO1hcZmsYmc",
  authDomain: "pollos-0.firebaseapp.com",
  projectId: "pollos-0",
  storageBucket: "pollos-0.firebasestorage.app",
  messagingSenderId: "264004338513",
  appId: "1:264004338513:web:6ecadbd7c7bda7e4cd0970",
  measurementId: "G-E0M83XDQHP"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };
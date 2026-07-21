import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
 apiKey: "AIzaSyBx830RNXlItm-H7HljmY9X5hZDhrvt7mg",
  authDomain: "loginauthentication-4e24d.firebaseapp.com",
  projectId: "loginauthentication-4e24d",
  storageBucket: "loginauthentication-4e24d.firebasestorage.app",
  messagingSenderId: "434026776350",
  appId: "1:434026776350:web:dff7ed2148768d7161ab0f"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Cấu hình Firebase của bạn
export const firebaseConfig = {
  apiKey: "AIzaSyC5xVaNdFkmTiaAbnYoFSR2yF-tmoVIvJk",
  authDomain: "hgnam-df6b9.firebaseapp.com",
  projectId: "hgnam-df6b9",
  storageBucket: "hgnam-df6b9.firebasestorage.app",
  messagingSenderId: "922556015106",
  appId: "1:922556015106:web:2db39392aec6965660bd1b"
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

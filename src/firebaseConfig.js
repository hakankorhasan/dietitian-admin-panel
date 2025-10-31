// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// =================================================================
// TODO: KENDİ FIREBASE CONFIG BİLGİLERİNİZİ BURAYA YAPIŞTIRIN
// Firebase Konsolu -> Proje Ayarları (⚙️) -> Genel -> SDK Kurulumu
// =================================================================
const firebaseConfig = {
  apiKey: "AIzaSyAN-TAWN-9urdfvm5rbHCVdvbWjbczOk7w",
  authDomain: "dietitian-app-58ea9.firebaseapp.com",
  projectId: "dietitian-app-58ea9",
  storageBucket: "dietitian-app-58ea9.firebasestorage.app",
  messagingSenderId: "406785358183",
  appId: "1:406785358183:web:0df3bbbbb8b6f6cb5cd7c2",
  measurementId: "G-3VV21KDF1E"
};
// =================================================================

// Firebase uygulamasını başlat
const app = initializeApp(firebaseConfig);

// Firebase Auth servisini al ve dışa aktar
// Diğer dosyalardan (örn: LoginPage) buna erişeceğiz
export const auth = getAuth(app);
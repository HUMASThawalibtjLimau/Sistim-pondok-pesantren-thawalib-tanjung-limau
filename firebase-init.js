// Konfigurasi Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA-7W4ffHNjQ4ocUyx3xjWJWkWYZTJujpM",
  authDomain: "thawalib-tanjung-limau-7f5f6.firebaseapp.com",
  projectId: "thawalib-tanjung-limau-7f5f6",
};

// ==========================
// APP UTAMA (SESSION ADMIN)
// ==========================
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();

// ==========================
// APP KEDUA (BUAT USER BARU)
// ==========================
let authKedua;

try {
  const appKedua = firebase.initializeApp(firebaseConfig, "appKedua");
  authKedua = appKedua.auth();
} catch (e) {
  authKedua = firebase.app("appKedua").auth();
}

// Paste your Firebase web app settings here (Firebase console → Project settings → Your apps → Web app → SDK setup and configuration → Config).
// These values are not secret: they identify your project. Access is controlled by the sign-in and the rules in firestore.rules and storage.rules.
// Set uploads to false if your project has no Cloud Storage (then documents and PDFs are added as links instead of uploads).
window.SAFAR_FIREBASE = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID",
  uploads: true
};

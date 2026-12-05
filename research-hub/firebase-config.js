// Firebase web app settings for the SAFAR Research Hub (project: safar-research-hub).
// These values are not secret: they identify the project. Access is controlled by Google sign-in
// and the rules in firestore.rules / storage.rules (invite-only allow list).
// uploads: set to true once Cloud Storage is turned on (Blaze plan); until then files are added as links.
window.SAFAR_FIREBASE = {
  apiKey: "AIzaSyB0PrIxA45wFAFfqR7aF0p_7sZjmcSWJ-s",
  authDomain: "safar-research-hub.firebaseapp.com",
  projectId: "safar-research-hub",
  storageBucket: "safar-research-hub.firebasestorage.app",
  messagingSenderId: "66020785059",
  appId: "1:66020785059:web:e47bdb727c0b44320bf816",
  uploads: false
};

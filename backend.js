/* Connects SCOUTVENTURE to Firebase (Authentication + Cloud Firestore).
   If no config is filled in, the site still runs in demo mode. */
(function () {
  var c = window.SV_FIREBASE_CONFIG;
  var ok = !!(c && c.apiKey && c.apiKey.indexOf('YOUR_') !== 0 && window.firebase);
  window.SV_BACKEND = { configured: ok };
  if (!ok) return;
  firebase.initializeApp(c);
  var db = firebase.firestore();
  var auth = firebase.auth();
  try { db.settings({ ignoreUndefinedProperties: true, merge: true }); } catch (e) {}
  if (window.SV_USE_EMULATORS) { /* local testing only */
    auth.useEmulator('http://127.0.0.1:9099');
    db.useEmulator('127.0.0.1', 8080);
  }
  window.SV_BACKEND.db = db;
  window.SV_BACKEND.auth = auth;
})();

const { initializeApp, getApps, cert } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

if (!getApps().length) {
  const emulatorHost = process.env.FIREBASE_AUTH_EMULATOR_HOST;
  const projectId = process.env.GCLOUD_PROJECT || "demo-cleanliness";
  const key = process.env.FB_SERVICE_KEY?.trim();

  if (emulatorHost) {
    initializeApp({ projectId });
    console.log(`Firebase Admin running offline with Auth Emulator on ${emulatorHost} (Project: ${projectId})`);
  } else if (key) {
    try {
      const decoded = Buffer.from(key, "base64").toString("utf8");
      initializeApp({ credential: cert(JSON.parse(decoded)) });
      console.log("Firebase Admin initialized successfully.");
    } catch (err) {
      console.error("Failed to parse FB_SERVICE_KEY:", err.message);
    }
  } else {
    console.warn("Notice: Neither FIREBASE_AUTH_EMULATOR_HOST nor FB_SERVICE_KEY is set.");
  }
}

module.exports = { getAuth };

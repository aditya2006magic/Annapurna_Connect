
Annapurna Connect - Full Static Website (Firebase-ready demo) - Team Runtime Terror

This version includes client-side Firebase integration (Firestore) for partner & NGO sign-up forms and an admin page to view submissions.
IMPORTANT: Replace the firebaseConfig placeholders in partner_signup.html, ngo_signup.html and admin.html with your Firebase project's config.

Steps to get a working Firebase integration:
1. Create a Firebase project at https://console.firebase.google.com/
2. Add a Web App in your Firebase project settings to get the firebaseConfig values.
3. Enable Firestore Database (in Native mode).
4. (Optional) Set Firestore rules for demo/testing: 
   service cloud.firestore { match /databases/{database}/documents { match /{document=**} { allow read, write: if true; } } }
   **For production** restrict rules to authenticated users and field validation.
5. Replace the firebaseConfig object in partner_signup.html, ngo_signup.html and admin.html with the config from step 2.
6. Host the site (Netlify / Vercel / Firebase Hosting). The site is static so it will work on any static host.

Security note: The client-side code uses Firestore directly; for a more secure production setup, you should implement server-side validation or use Firebase Authentication and stricter Firestore rules.

Admin page: admin.html shows recent submissions from Firestore (requires read permission).

Files included in this package:
- index.html, problem.html, leaderboard.html, partner_signup.html, ngo_signup.html, admin.html
- styles.css, script.js, data.json, logo.svg
- README.txt (this file)

If you want, I can:
- Deploy this site to Netlify/Vercel and configure a demo domain (I will provide step-by-step commands and config).
- Convert the admin to a protected route with Firebase Auth.
- Replace client-side Firestore with serverless functions for secure writes.


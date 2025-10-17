# Real-Time Chat with Firebase

A demo real-time chat application built with React and Firebase (Realtime Database & Auth).

## Features
- Real-time messaging
- Email & Google authentication
- Typing indicators & read receipts
- Attachments via Firebase Storage

## Setup
1. Clone or extract the repository.
2. Create a Firebase project and enable Authentication (Email+Google), Realtime Database, and Storage.
3. Copy your firebase config into `client/src/firebase.js` replacing the placeholders.
4. (Optional) If you use the server, place your `serviceAccountKey.json` inside `/server` and install server deps.
5. Install and run client:
   ```bash
   cd client
   npm install
   npm run dev
   ```
6. Deploy to Firebase Hosting:
   ```bash
   npm i -g firebase-tools
   firebase login
   firebase init hosting
   firebase deploy
   ```

## Notes
- This project uses Firebase Realtime Database; you can switch to Firestore if needed.
- Secure your service account key and do not commit it to source control.

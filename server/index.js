const express = require('express');
const admin = require('firebase-admin');
const cors = require('cors');
const serviceAccount = require('./serviceAccountKey.json'); // Add your key here if used

try {
  admin.initializeApp({ credential: admin.credential.cert(serviceAccount), databaseURL: 'https://YOUR_PROJECT_ID.firebaseio.com' });
} catch(e) {
  // local dev or missing key -> skip admin init in this sample
  console.log('firebase-admin init skipped (ensure serviceAccountKey.json exists for real use).');
}
const db = admin.database ? admin.database() : null;
const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/createCustomToken', async (req,res)=>{
  const { uid } = req.body;
  try{
    const token = await admin.auth().createCustomToken(uid);
    res.json({ token });
  }catch(e){ res.status(500).json({ error: e.message }); }
});

app.listen(4000, ()=>console.log('Server on 4000'));

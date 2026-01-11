console.log("Server file started");
const express = require("express");
const cors = require("cors");
const admin = require("firebase-admin");

const serviceAccount = require("./serviceAccount.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send", async (req, res) => {
  const { title, body } = req.body;

  const message = {
    notification: {
      title: title,
      body: body,
    },
    topic: "allUsers", // إرسال للجميع
  };

  try {
    await admin.messaging().send(message);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.use(express.static(__dirname)); // يجعل كل ملفات المجلد متاحة
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});

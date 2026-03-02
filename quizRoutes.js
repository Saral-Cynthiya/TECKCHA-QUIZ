const express = require("express");
const router = express.Router();
const db = require("../firebase");

router.get("/questions", async (req, res) => {
  try {
    const snapshot = await db.collection("questions").get();
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/submit", async (req, res) => {
  try {
    const { name, score } = req.body;

    await db.collection("results").add({
      name,
      score,
      timestamp: new Date()
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
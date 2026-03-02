const express = require("express");
const router = express.Router();
const db = require("../firebase");

router.post("/add", async (req, res) => {
  try {
    await db.collection("questions").add(req.body);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
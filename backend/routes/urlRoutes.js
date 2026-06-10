const express = require("express");
const router = express.Router();

const {
  createShortUrl,
  getOriginalUrl,
  getAllUrls,
  updateShortUrl,
  deleteShortUrl,
  getStats
} = require("../controllers/urlController");

router.post("/shorten", createShortUrl);

router.get("/shorten", getAllUrls);

router.get("/shorten/:shortCode", getOriginalUrl);

router.put("/shorten/:shortCode", updateShortUrl);

router.delete("/shorten/:shortCode", deleteShortUrl);

router.get("/shorten/:shortCode/stats", getStats);

module.exports = router;
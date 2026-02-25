const express = require("express");
const {updateViews, updateLikes, getTrendingVideos} = require("../controllers/stats.controller");

const router = express.Router();

router.patch("/views/:videoId", updateViews);
router.patch("/likes/:videoId", updateLikes);
router.get("/trending", getTrendingVideos);

module.exports = router;

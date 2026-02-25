const express = require("express");
const {publishVideo, getVideos, getVideoById} = require("../controllers/video.controller")

const router = express.Router();

router.post("/publish-video", publishVideo)
router.get("/get-videos", getVideos)
router.get("/:videoId", getVideoById)

module.exports = router;
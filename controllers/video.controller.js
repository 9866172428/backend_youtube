const Video = require("../models/Video.model");
const VideoStats = require("../models/VideoStats");

// controller to insert video and video stats

const publishVideo = async(req, res) => {
    try{
      const {title, description, channelId, category, tags, duration} = req.body;

      // validation
      if(!title || !channelId) {
        return res.status(400).json({message: "Title and channelId are required"})
      }

      // check if channel exists
      const channel = await require("../models/Channel.model").findById(channelId)
      if(!channel) {
        return res.status(404).json({message: "Channel not found"})
      }

      //create video 
      const video = new Video({
        title, description, channelId
      })

      await video.save();

      // create stats
      const stats = new VideoStats({
        category, 
        tags: tags || [], 
        video_id : video._id,
        duration: duration || "00:00:00"
      })

      await stats.save()

      return res.status(201).json({message : "video and video stats inserted successfully", 
        video, stats
      })
    }catch(err){
        console.log("err", err)
        return res.status(500).json({message: "Server error", error: err.message})
    }
}

// get all videos with pagination
const getVideos = async(req, res) => {
    try{
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const totalVideos = await Video.countDocuments();

        const videos = await Video.aggregate([
            {
                $sort: {createdAt: -1}
            },
            {
                $skip: skip
            },
            {
                $limit: limit
            },
            {
                $lookup: {
                    from: "channels",
                    localField: "channelId",
                    foreignField: "_id",
                    as: "channel"
                }
            },
            {
                $unwind: "$channel"
            },
            {
                $lookup: {
                    from: "videostats",
                    localField: "_id",
                    foreignField: "video_id",
                    as: "stats"
                }
            },
            {
                $unwind: {
                    path: "$stats",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    title: 1,
                    description: 1,
                    channelName: "$channel.channelName",
                    channelId: "$channel._id",
                    views: "$stats.views",
                    likes: "$stats.likes",
                    duration: "$stats.duration",
                    category: "$stats.category",
                    createdAt: 1
                }
            }
        ])

        return res.status(200).json({
            message: "Videos fetched",
            data: videos,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(totalVideos / limit),
                totalVideos,
                limit
            }
        })
    }catch(err){
        console.log("err", err)
        return res.status(500).json({message: "Server error", error: err.message})
    }
}

// get video by id
const getVideoById = async(req, res) => {
    try{
        const {videoId} = req.params;

        const video = await Video.aggregate([
            {
                $match: {_id: new require("mongoose").Types.ObjectId(videoId)}
            },
            {
                $lookup: {
                    from: "channels",
                    localField: "channelId",
                    foreignField: "_id",
                    as: "channel"
                }
            },
            {
                $unwind: "$channel"
            },
            {
                $lookup: {
                    from: "videostats",
                    localField: "_id",
                    foreignField: "video_id",
                    as: "stats"
                }
            },
            {
                $unwind: {
                    path: "$stats",
                    preserveNullAndEmptyArrays: true
                }
            }
        ])

        if(!video || video.length === 0) {
            return res.status(404).json({message: "Video not found"})
        }

        return res.status(200).json({message: "Video fetched", data: video[0]})
    }catch(err){
        console.log("err", err)
        return res.status(500).json({message: "Server error", error: err.message})
    }
}

// exporting the controller

module.exports = {publishVideo, getVideos, getVideoById}

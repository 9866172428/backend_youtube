const express = require("express");
const dotenv = require("dotenv").config();
const mongoose = require("mongoose");

// user router

const userRouter = require("./routes/user.routes")
const channelRouter = require("./routes/channel.route");
const videoRouter = require("./routes/video.routes")
const statsRouter = require("./routes/stats.routes")

const port = process.env.PORT || 4000

const app = express();

// parsing

app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("DB is connected")
}).catch((err) => console.log("err", err.message))

// endpoints

// user
app.use("/api", userRouter)

// channel
app.use("/api/channel", channelRouter)

app.get("/", (req, res) => {
    return res.status(200).json({message : "Welcome to youtube backend"})
})

// video
app.use("/api/video", videoRouter)

// stats
app.use("/api/stats", statsRouter)

// 404 handler
app.use((req, res) => {
    res.status(404).json({message: "Route not found"})
})

// error handler
app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).json({message: "Something went wrong!", error: err.message})
})

app.listen(port, () => {
    console.log(`server is running on port ${port}`)
})

//.  http://localhost:4000/api/create-user



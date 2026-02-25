# YouTube Clone Backend API

A RESTful API for a YouTube-like platform built with Node.js, Express, and MongoDB featuring advanced aggregation pipelines.

## Features

- User management with role-based access (viewer/creator)
- Channel creation and management
- Video publishing with statistics tracking
- Video views, likes/dislikes tracking
- Trending videos algorithm
- Advanced MongoDB aggregation pipelines
- Pagination support
- Input validation and error handling
- Docker support

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Docker

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
copy .env.example .env
```

3. Update MongoDB URI in `.env` file:
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/youtube_clone
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Start the server:
```bash
npm start
```

Server will run on http://localhost:4000

## API Endpoints

### Users
- `POST /api/create-user` - Create a new user
  - Body: `{username, email, role}`
- `GET /api/get-users?page=1&limit=3` - Get users with pagination

### Channels
- `POST /api/channel/create-channel` - Create a channel (creator only)
  - Body: `{ownerId, channelName, about}`
- `GET /api/channel/get-account-details` - Get account details
  - Body: `{ownerId}`
- `GET /api/channel/get-all-details/:userId` - Get complete user profile with channel, videos, and stats

### Videos
- `POST /api/video/publish-video` - Publish a video with stats
  - Body: `{title, description, channelId, category, tags, duration}`
- `GET /api/video/get-videos?page=1&limit=10` - Get all videos with pagination
- `GET /api/video/:videoId` - Get video by ID with full details

### Stats
- `PATCH /api/stats/views/:videoId` - Increment video views
- `PATCH /api/stats/likes/:videoId` - Like/unlike video
  - Body: `{action: "like" | "unlike"}`
- `GET /api/stats/trending?limit=10` - Get trending videos by views

## Testing

Use the `test-api.rest` file with REST Client extension in VS Code, or use Postman/Thunder Client.

## Docker

Build and run with Docker:
```bash
docker build -t youtube-backend .
docker run -p 4000:4000 youtube-backend
```

## Project Structure

```
├── controllers/       # Business logic
├── models/           # Mongoose schemas
├── routes/           # API routes
├── index.js          # Entry point
├── Dockerfile        # Docker configuration
└── package.json      # Dependencies
```

## MongoDB Aggregation Features

This project demonstrates advanced MongoDB aggregation techniques:
- Multi-collection joins using `$lookup`
- Array operations with `$map`, `$filter`, `$mergeObjects`
- Sorting and pagination with `$sort`, `$skip`, `$limit`
- Data transformation with `$project` and `$addFields`
- Nested document handling with `$unwind`

## License

ISC


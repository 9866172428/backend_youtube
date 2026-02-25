# Quick Start Guide

## Prerequisites
- Node.js installed
- MongoDB installed and running

## Steps

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
PORT=4000
MONGO_URI=mongodb://localhost:27017/youtube_clone
```

3. Start MongoDB:
```bash
mongod
```

4. Start the server:
```bash
npm start
```

5. Test the API:

### Step 1: Create a Creator User
```bash
curl -X POST http://localhost:4000/api/create-user ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"john_creator\",\"email\":\"john@example.com\",\"role\":\"creator\"}"
```

Copy the `_id` from the response (this is your userId).

### Step 2: Create a Channel
```bash
curl -X POST http://localhost:4000/api/channel/create-channel ^
  -H "Content-Type: application/json" ^
  -d "{\"ownerId\":\"YOUR_USER_ID\",\"channelName\":\"Tech Channel\",\"about\":\"Tech tutorials\"}"
```

Copy the `_id` from the response (this is your channelId).

### Step 3: Publish a Video
```bash
curl -X POST http://localhost:4000/api/video/publish-video ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"My First Video\",\"description\":\"Tutorial\",\"channelId\":\"YOUR_CHANNEL_ID\",\"category\":\"Education\",\"tags\":[\"tutorial\"],\"duration\":\"00:10:00\"}"
```

### Step 4: Get All Details
```bash
curl http://localhost:4000/api/channel/get-all-details/YOUR_USER_ID
```

### Step 5: Get Trending Videos
```bash
curl http://localhost:4000/api/stats/trending?limit=5
```

## Using REST Client (VS Code)

1. Install "REST Client" extension
2. Open `test-api.rest`
3. Update the variables with your IDs
4. Click "Send Request" above each endpoint

## Success!

Your YouTube clone backend is now running. Check the README.md for complete API documentation.

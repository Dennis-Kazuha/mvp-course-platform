# MVP Course Platform - Cloudflare Setup Guide

This document provides instructions for deploying the MVP Course Platform to Cloudflare infrastructure.

## Architecture Overview

The platform is built on the Cloudflare ecosystem:

- **Frontend:** Next.js 14+ with React, deployed to Cloudflare Pages
- **Backend:** tRPC procedures running on Cloudflare Workers (via Express adapter)
- **Database:** Cloudflare D1 (SQLite) for storing users, courses, lessons, transcripts, and embeddings
- **Video Hosting:** Cloudflare Stream for video delivery
- **AI/Search:** Cloudflare Vectorize for semantic search, Workers AI for natural language processing
- **Storage:** Cloudflare R2 for file storage (optional, for instructor uploads)

## Prerequisites

1. Cloudflare account with appropriate permissions
2. `wrangler` CLI installed (`npm install -g wrangler`)
3. Node.js 18+ and pnpm
4. Git for version control

## Database Setup (Cloudflare D1)

### 1. Create D1 Database

```bash
# Create a new D1 database
wrangler d1 create mvp-course-platform

# This will output a binding configuration to add to wrangler.toml
```

### 2. Push Schema to D1

```bash
# Generate migrations and push schema
pnpm db:push
```

### 3. Seed Initial Data

```bash
# Run the seed script to populate test data
node seed-db.mjs
```

## Environment Variables

Create a `.env` file with the following variables:

```env
# Database
DATABASE_URL=mysql://user:password@host/database

# Cloudflare
CLOUDFLARE_API_TOKEN=your_api_token
CLOUDFLARE_ACCOUNT_ID=your_account_id

# OAuth (Manus)
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://manus.im

# LLM and APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_api_key
VITE_FRONTEND_FORGE_API_KEY=your_frontend_key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im

# JWT
JWT_SECRET=your_jwt_secret_key

# Owner Info
OWNER_OPEN_ID=your_open_id
OWNER_NAME=Your Name
```

## Cloudflare Stream Integration

### 1. Upload Videos to Cloudflare Stream

```bash
# Use Cloudflare API to upload videos
curl -X POST https://api.cloudflare.com/client/v4/accounts/{account_id}/stream \
  -H "Authorization: Bearer {api_token}" \
  -F file=@video.mp4
```

### 2. Store Video IDs in Database

Once uploaded, store the Cloudflare Stream video ID in the `lessons.videoId` field:

```sql
UPDATE lessons SET videoId = 'cf-video-id-from-stream' WHERE id = 1;
```

### 3. Generate Transcripts

Use Cloudflare's speech-to-text API or integrate with external services:

```bash
# Example: Use Whisper API via Manus platform
curl -X POST https://api.manus.im/v1/audio/transcriptions \
  -H "Authorization: Bearer {api_key}" \
  -F file=@video.mp4 \
  -F model=whisper-1
```

### 4. Store Transcripts in D1

Parse the transcript response and store time-coded segments:

```sql
INSERT INTO transcripts (lessonId, startTime, endTime, text, speaker, order)
VALUES (1, 0, 30000, 'Welcome to the lesson', 'Instructor', 1);
```

## Cloudflare Vectorize Setup

### 1. Create Vectorize Index

```bash
# Create a new Vectorize index for embeddings
wrangler vectorize create mvp-course-embeddings
```

### 2. Generate and Store Embeddings

The platform automatically generates embeddings for transcript segments using Workers AI:

```typescript
// In your backend procedure
const embedding = await generateEmbedding(transcriptText);
await saveEmbedding(transcriptId, embedding, metadata);
```

### 3. Semantic Search

When users ask questions, the system:

1. Generates an embedding for the question
2. Searches Vectorize for similar transcript segments
3. Uses those segments as context for the LLM

## Workers AI Integration

### 1. Enable Workers AI

Workers AI is automatically available in your Workers environment.

### 2. Use for Chat Responses

The chat router uses Workers AI to generate responses with transcript context:

```typescript
const response = await invokeLLM({
  messages: [
    { role: "system", content: "You are an AI tutor..." },
    { role: "user", content: userMessage },
  ],
});
```

## Deployment Steps

### 1. Deploy to Cloudflare Pages

```bash
# Build the frontend
pnpm build

# Deploy to Cloudflare Pages
wrangler pages deploy dist/client
```

### 2. Deploy Workers (Backend)

```bash
# The backend is deployed automatically with Pages
# But you can also deploy separately:
wrangler deploy
```

### 3. Configure wrangler.toml

```toml
name = "mvp-course-platform"
type = "javascript"
account_id = "your_account_id"
workers_dev = true

[env.production]
routes = [
  { pattern = "example.com/api/*", zone_name = "example.com" }
]

[[d1_databases]]
binding = "DB"
database_name = "mvp-course-platform"
database_id = "your_database_id"

[[vectorize]]
binding = "VECTORIZE"
index_name = "mvp-course-embeddings"

[build]
command = "pnpm build"
cwd = "."
```

## API Endpoints

### Course Endpoints

- `GET /api/trpc/course.getCourse` - Fetch course with chapters
- `GET /api/trpc/course.getChapter` - Fetch chapter with lessons
- `GET /api/trpc/course.getLesson` - Fetch lesson with transcripts
- `GET /api/trpc/course.getUserLessonProgress` - Get user's lesson progress
- `GET /api/trpc/course.getCourseProgressForUser` - Get user's course progress
- `POST /api/trpc/course.updateLessonProgress` - Update lesson progress

### Chat Endpoints

- `GET /api/trpc/chat.getHistory` - Fetch chat history
- `POST /api/trpc/chat.sendMessage` - Send message and get AI response

## Testing

### Run Unit Tests

```bash
# Run all tests
pnpm test

# Run specific test file
pnpm test server/routers/course.test.ts

# Watch mode
pnpm test --watch
```

### Manual Testing

1. Navigate to `http://localhost:3000`
2. Create a test course and lessons
3. Test the lesson player at `/course/1/lesson/1`
4. Try asking questions in the AI tutor chat

## Performance Optimization

### 1. Caching Strategy

- Cache course data for 1 hour
- Cache transcript data for 24 hours
- Cache user progress for 5 minutes

### 2. Database Indexing

Create indexes for common queries:

```sql
CREATE INDEX idx_lessons_chapterId ON lessons(chapterId);
CREATE INDEX idx_transcripts_lessonId ON transcripts(lessonId);
CREATE INDEX idx_userProgress_userId ON userProgress(userId);
CREATE INDEX idx_chatMessages_lessonId ON chatMessages(lessonId);
```

### 3. Video Optimization

- Use Cloudflare Stream's adaptive bitrate streaming
- Enable caching for video manifests
- Use CDN for thumbnail generation

## Monitoring and Logging

### 1. Enable Cloudflare Analytics

Monitor your application performance through Cloudflare dashboard:

- Request rate and latency
- Error rates
- Cache hit ratio

### 2. Application Logging

Logs are automatically sent to Cloudflare:

```typescript
console.log("Message"); // Visible in Cloudflare dashboard
console.error("Error"); // Error logs tracked separately
```

## Troubleshooting

### Database Connection Issues

```bash
# Test D1 connection
wrangler d1 execute mvp-course-platform --command "SELECT 1"
```

### Video Upload Failures

- Check file size (max 200GB per upload)
- Verify video format (MP4, WebM, etc.)
- Check API token permissions

### Vectorize Search Not Working

- Ensure embeddings are generated and stored
- Verify Vectorize index is created
- Check embedding dimensions match index configuration

## Security Considerations

1. **API Keys:** Store all API keys in Cloudflare Secrets
2. **CORS:** Configure CORS headers for your domain
3. **Rate Limiting:** Implement rate limiting on chat endpoint
4. **Authentication:** All protected endpoints require valid JWT token
5. **Data Encryption:** Enable encryption at rest for D1 database

## Scaling Considerations

### Horizontal Scaling

Cloudflare Workers automatically scale based on traffic. No manual configuration needed.

### Database Scaling

For large datasets:

1. Implement pagination for lesson lists
2. Use database connection pooling
3. Archive old chat messages
4. Implement caching layer

### Video Delivery

Cloudflare Stream automatically optimizes video delivery:

- Adaptive bitrate streaming
- Geographic distribution
- Automatic format conversion

## Next Steps

1. Set up custom domain in Cloudflare
2. Configure SSL/TLS certificates
3. Set up monitoring and alerting
4. Implement analytics tracking
5. Add instructor upload interface
6. Implement payment processing (optional)

## Support and Resources

- [Cloudflare Documentation](https://developers.cloudflare.com)
- [D1 Documentation](https://developers.cloudflare.com/d1/)
- [Vectorize Documentation](https://developers.cloudflare.com/vectorize/)
- [Workers AI Documentation](https://developers.cloudflare.com/workers-ai/)
- [Stream Documentation](https://developers.cloudflare.com/stream/)

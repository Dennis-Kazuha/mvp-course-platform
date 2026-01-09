# MVP Course Platform - TODO

## Database & Schema
- [x] Define D1 schema (users, courses, chapters, lessons, transcripts, embeddings, progress)
- [x] Create migration files and push schema to D1
- [x] Seed initial course data for testing

## Frontend Components
- [x] LessonLayout - Main responsive grid layout (sidebar, video, transcript, chat)
- [x] SidebarNavigation - Collapsible course syllabus with completion indicators
- [x] VideoPlayer - Cloudflare Stream placeholder component with playback controls
- [x] TranscriptView - Auto-scrolling transcript with timestamp synchronization
- [x] ChatInterface - AI tutor chat with message history and streaming support
- [x] LessonPage - Route handler integrating all components

## Backend API (tRPC Procedures)
- [x] Lesson data fetching (course, chapters, lessons, transcripts)
- [x] User progress tracking (mark lesson complete, get completion status)
- [x] Chat message handling with AI response generation
- [ ] Transcript embedding and storage in Vectorize
- [ ] Semantic search across transcripts using Vectorize
- [ ] Video upload handler for instructors (Cloudflare Stream integration)
- [ ] Transcript generation from audio (speech-to-text)

## AI & Search Integration
- [ ] Cloudflare Vectorize setup and embedding generation
- [ ] RAG pipeline for transcript context retrieval
- [x] Workers AI integration for chat responses with citations
- [x] Timestamp extraction from transcript segments

## Instructor Features
- [ ] Video upload interface to Cloudflare Stream
- [ ] Transcript upload or auto-generation from video
- [ ] Course and chapter management UI
- [ ] Lesson creation and editing

## Testing & Validation
- [x] Unit tests for backend procedures
- [ ] Integration tests for lesson player flow
- [ ] Manual testing of transcript sync and chat functionality
- [ ] Performance testing for large transcripts

## Deployment & Documentation
- [x] wrangler.toml configuration for Cloudflare deployment
- [x] Environment variables setup guide
- [x] Deployment instructions
- [x] API documentation

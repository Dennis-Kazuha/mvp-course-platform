# MVP Course Platform - API Documentation

This document provides comprehensive API documentation for the MVP Course Platform.

## Base URL

```
https://api.yourdomain.com/api/trpc
```

All requests use the tRPC protocol over HTTP POST.

## Authentication

All protected endpoints require a valid JWT token in the `Authorization` header:

```
Authorization: Bearer <jwt_token>
```

Public endpoints do not require authentication.

## Data Types

### User

```typescript
interface User {
  id: number;
  openId: string;
  name: string | null;
  email: string | null;
  loginMethod: string | null;
  role: "user" | "admin" | "instructor";
  createdAt: Date;
  updatedAt: Date;
  lastSignedIn: Date;
}
```

### Course

```typescript
interface Course {
  id: number;
  title: string;
  description: string | null;
  instructorId: number;
  thumbnail: string | null;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
  chapters?: Chapter[];
}
```

### Chapter

```typescript
interface Chapter {
  id: number;
  courseId: number;
  title: string;
  description: string | null;
  order: number;
  createdAt: Date;
  updatedAt: Date;
  lessons?: Lesson[];
}
```

### Lesson

```typescript
interface Lesson {
  id: number;
  chapterId: number;
  title: string;
  description: string | null;
  videoId: string;
  duration: number | null; // in seconds
  order: number;
  createdAt: Date;
  updatedAt: Date;
  transcripts?: Transcript[];
}
```

### Transcript

```typescript
interface Transcript {
  id: number;
  lessonId: number;
  startTime: number; // in milliseconds
  endTime: number; // in milliseconds
  text: string;
  speaker: string | null;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### UserProgress

```typescript
interface UserProgress {
  id: number;
  userId: number;
  lessonId: number;
  isCompleted: boolean;
  watchedDuration: number; // in seconds
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
```

### ChatMessage

```typescript
interface ChatMessage {
  id: number;
  userId: number;
  lessonId: number;
  role: "user" | "assistant";
  content: string;
  citations: Citation[] | null;
  createdAt: Date;
}

interface Citation {
  timestamp: string; // "MM:SS" format
  text: string;
}
```

## Course Endpoints

### Get Course with Chapters

**Endpoint:** `course.getCourse`

**Method:** GET

**Authentication:** Public

**Request:**

```json
{
  "courseId": 1
}
```

**Response:**

```json
{
  "id": 1,
  "title": "Introduction to Web Development",
  "description": "Learn the basics of HTML, CSS, and JavaScript",
  "instructorId": 1,
  "thumbnail": "https://...",
  "isPublished": true,
  "chapters": [
    {
      "id": 1,
      "courseId": 1,
      "title": "Chapter 1: HTML Basics",
      "order": 1
    }
  ]
}
```

**Status Codes:**

- `200 OK` - Course found
- `404 Not Found` - Course not found

---

### Get Chapter with Lessons

**Endpoint:** `course.getChapter`

**Method:** GET

**Authentication:** Public

**Request:**

```json
{
  "chapterId": 1
}
```

**Response:**

```json
{
  "id": 1,
  "courseId": 1,
  "title": "Chapter 1: HTML Basics",
  "description": "Learn the fundamentals of HTML",
  "order": 1,
  "lessons": [
    {
      "id": 1,
      "chapterId": 1,
      "title": "Lesson 1.1: HTML Structure",
      "videoId": "cf-video-001",
      "duration": 600,
      "order": 1
    }
  ]
}
```

---

### Get Lesson with Transcripts

**Endpoint:** `course.getLesson`

**Method:** GET

**Authentication:** Public

**Request:**

```json
{
  "lessonId": 1
}
```

**Response:**

```json
{
  "id": 1,
  "chapterId": 1,
  "title": "Lesson 1.1: HTML Structure",
  "description": "Understanding HTML document structure",
  "videoId": "cf-video-001",
  "duration": 600,
  "order": 1,
  "transcripts": [
    {
      "id": 1,
      "lessonId": 1,
      "startTime": 0,
      "endTime": 30000,
      "text": "Welcome to this lesson on HTML structure.",
      "speaker": "Instructor",
      "order": 1
    }
  ]
}
```

---

### Get User Lesson Progress

**Endpoint:** `course.getUserLessonProgress`

**Method:** GET

**Authentication:** Protected

**Request:**

```json
{
  "lessonId": 1
}
```

**Response:**

```json
{
  "id": 1,
  "userId": 1,
  "lessonId": 1,
  "isCompleted": false,
  "watchedDuration": 300,
  "completedAt": null
}
```

---

### Get Course Progress for User

**Endpoint:** `course.getCourseProgressForUser`

**Method:** GET

**Authentication:** Protected

**Request:**

```json
{
  "courseId": 1
}
```

**Response:**

```json
{
  "total": 10,
  "completed": 3
}
```

---

### Update Lesson Progress

**Endpoint:** `course.updateLessonProgress`

**Method:** POST

**Authentication:** Protected

**Request:**

```json
{
  "lessonId": 1,
  "isCompleted": true,
  "watchedDuration": 600
}
```

**Response:**

```json
{
  "success": true
}
```

**Notes:**

- `isCompleted` and `watchedDuration` are optional
- If not provided, existing values are preserved

---

## Chat Endpoints

### Get Chat History

**Endpoint:** `chat.getHistory`

**Method:** GET

**Authentication:** Protected

**Request:**

```json
{
  "lessonId": 1
}
```

**Response:**

```json
[
  {
    "id": 1,
    "userId": 1,
    "lessonId": 1,
    "role": "user",
    "content": "What is HTML?",
    "citations": null,
    "createdAt": "2024-01-15T10:30:00Z"
  },
  {
    "id": 2,
    "userId": 1,
    "lessonId": 1,
    "role": "assistant",
    "content": "HTML is a markup language used to create web pages. The instructor explains this at [00:30].",
    "citations": [
      {
        "timestamp": "00:30",
        "text": "HTML stands for HyperText Markup Language"
      }
    ],
    "createdAt": "2024-01-15T10:30:05Z"
  }
]
```

---

### Send Message

**Endpoint:** `chat.sendMessage`

**Method:** POST

**Authentication:** Protected

**Request:**

```json
{
  "lessonId": 1,
  "message": "What is the difference between HTML and CSS?"
}
```

**Response:**

```json
{
  "message": "HTML is used for structure, while CSS is used for styling. The instructor discusses this at [02:15].",
  "citations": [
    {
      "timestamp": "02:15",
      "text": "CSS is used to style HTML elements"
    }
  ]
}
```

**Status Codes:**

- `200 OK` - Message processed successfully
- `400 Bad Request` - Invalid request format
- `401 Unauthorized` - Missing or invalid authentication
- `500 Internal Server Error` - Server error

---

## Authentication Endpoints

### Get Current User

**Endpoint:** `auth.me`

**Method:** GET

**Authentication:** Public (returns null if not authenticated)

**Response:**

```json
{
  "id": 1,
  "openId": "user-001",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user"
}
```

---

### Logout

**Endpoint:** `auth.logout`

**Method:** POST

**Authentication:** Public

**Response:**

```json
{
  "success": true
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message"
  }
}
```

### Common Error Codes

- `UNAUTHORIZED` - Missing or invalid authentication
- `FORBIDDEN` - User does not have permission
- `NOT_FOUND` - Resource not found
- `BAD_REQUEST` - Invalid request format
- `INTERNAL_SERVER_ERROR` - Server error

---

## Rate Limiting

API requests are rate limited to prevent abuse:

- **Public endpoints:** 100 requests per minute
- **Protected endpoints:** 1000 requests per minute

Rate limit information is included in response headers:

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642262400
```

---

## Pagination

List endpoints support pagination with query parameters:

```
?limit=10&offset=0
```

- `limit`: Number of items to return (default: 10, max: 100)
- `offset`: Number of items to skip (default: 0)

---

## Caching

The API uses HTTP caching headers to optimize performance:

- Course data: Cached for 1 hour
- Lesson data: Cached for 24 hours
- User progress: Not cached (real-time)
- Chat messages: Not cached (real-time)

---

## WebSocket Support (Future)

Real-time chat updates will be available via WebSocket connections:

```
wss://api.yourdomain.com/ws/chat/:lessonId
```

---

## Code Examples

### JavaScript/TypeScript

```typescript
import { trpc } from "@/lib/trpc";

// Get lesson with transcripts
const lesson = await trpc.course.getLesson.query({ lessonId: 1 });

// Send chat message
const response = await trpc.chat.sendMessage.mutate({
  lessonId: 1,
  message: "What is HTML?",
});

// Update progress
await trpc.course.updateLessonProgress.mutate({
  lessonId: 1,
  isCompleted: true,
  watchedDuration: 600,
});
```

### cURL

```bash
# Get lesson
curl -X GET "https://api.yourdomain.com/api/trpc/course.getLesson" \
  -H "Content-Type: application/json" \
  -d '{"lessonId": 1}'

# Send message (requires authentication)
curl -X POST "https://api.yourdomain.com/api/trpc/chat.sendMessage" \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"lessonId": 1, "message": "What is HTML?"}'
```

### Python

```python
import requests

# Get lesson
response = requests.get(
    "https://api.yourdomain.com/api/trpc/course.getLesson",
    json={"lessonId": 1}
)
lesson = response.json()

# Send message
headers = {"Authorization": f"Bearer {token}"}
response = requests.post(
    "https://api.yourdomain.com/api/trpc/chat.sendMessage",
    headers=headers,
    json={"lessonId": 1, "message": "What is HTML?"}
)
result = response.json()
```

---

## Versioning

The API follows semantic versioning. Current version: **1.0.0**

Breaking changes will be announced with a new major version.

---

## Support

For API support and issues, please contact:

- Email: support@yourdomain.com
- Documentation: https://docs.yourdomain.com
- GitHub Issues: https://github.com/yourusername/mvp-course-platform/issues

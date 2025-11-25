# Herta Puppet API Reference

## Base URL
```
http://localhost:8080
```

## Authentication
Currently, the API does not require authentication. This will be added in future versions.

---

## API Documentation

### Interactive Documentation
The API provides interactive Swagger documentation:

**Swagger UI**: http://localhost:8080/swagger/index.html

The Swagger UI allows you to:
- Browse all available endpoints
- View request/response schemas
- Test API calls directly from the browser
- See example requests and responses

---

## Standard Response Format

All API endpoints return responses in a standardized format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ },
  "meta": { /* pagination metadata (optional) */ },
  "timestamp": "2025-11-25T10:30:00Z"
}
```

### Error Response
```json
{
  "success": false,
  "message": "Request failed",
  "error": {
    "code": "ERROR_CODE",
    "message": "Detailed error message",
    "details": { /* additional error details */ }
  },
  "timestamp": "2025-11-25T10:30:00Z"
}
```

### Pagination Metadata
```json
{
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "total_pages": 10
  }
}
```

---

## Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `BAD_REQUEST` | 400 | Invalid request parameters |
| `UNAUTHORIZED` | 401 | Authentication required |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Resource conflict |
| `VALIDATION_ERROR` | 422 | Validation failed |
| `INTERNAL_SERVER_ERROR` | 500 | Server error |

---

## Endpoints

### Health Check

#### GET /health
Check if the service is healthy.

**Response:**
```json
{
  "success": true,
  "message": "Service is healthy",
  "data": {
    "service": "herta-puppet",
    "version": "1.0.0"
  },
  "timestamp": "2025-11-25T10:30:00Z"
}
```

---

## Master Context Management

Master contexts represent your goals, constraints, preferences, and focus areas.

### Context Types
- `goal` - Your objectives and aspirations
- `constraint` - Limitations and boundaries
- `preference` - Your preferences and choices
- `focus` - Current areas of attention

### Priority Scale
Priority ranges from 1 (low) to 10 (critical).

---

### Create Master Context

#### POST /api/v1/contexts

Create a new master context.

**Request Body:**
```json
{
  "context_type": "goal",
  "content": "Build a production-ready AI assistant API",
  "priority": 9,
  "active": true,
  "metadata": {
    "tags": ["development", "ai"],
    "category": "work"
  }
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "message": "Master context created successfully",
  "data": {
    "id": "abc123xyz",
    "context_type": "goal",
    "content": "Build a production-ready AI assistant API",
    "priority": 9,
    "active": true,
    "metadata": {
      "tags": ["development", "ai"],
      "category": "work"
    },
    "created_at": "2025-11-25T10:30:00Z",
    "updated_at": "2025-11-25T10:30:00Z"
  },
  "timestamp": "2025-11-25T10:30:00Z"
}
```

---

### List Master Contexts

#### GET /api/v1/contexts

Retrieve a list of master contexts with optional filtering.

**Query Parameters:**
- `context_type` (string, optional) - Filter by type: `goal`, `constraint`, `preference`, `focus`
- `active` (boolean, optional) - Filter by active status
- `page` (integer, optional, default: 1) - Page number
- `limit` (integer, optional, default: 10) - Items per page

**Example Request:**
```
GET /api/v1/contexts?context_type=goal&active=true&page=1&limit=10
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Master contexts retrieved successfully",
  "data": [
    {
      "id": "abc123xyz",
      "context_type": "goal",
      "content": "Build a production-ready AI assistant API",
      "priority": 9,
      "active": true,
      "metadata": {},
      "created_at": "2025-11-25T10:30:00Z",
      "updated_at": "2025-11-25T10:30:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "total_pages": 1
  },
  "timestamp": "2025-11-25T10:30:00Z"
}
```

---

### Get Master Context

#### GET /api/v1/contexts/:id

Retrieve a specific master context by ID.

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Master context retrieved successfully",
  "data": {
    "id": "abc123xyz",
    "context_type": "goal",
    "content": "Build a production-ready AI assistant API",
    "priority": 9,
    "active": true,
    "metadata": {},
    "created_at": "2025-11-25T10:30:00Z",
    "updated_at": "2025-11-25T10:30:00Z"
  },
  "timestamp": "2025-11-25T10:30:00Z"
}
```

---

### Update Master Context

#### PUT /api/v1/contexts/:id

Update an existing master context.

**Request Body:**
```json
{
  "context_type": "goal",
  "content": "Build and deploy a production-ready AI assistant API",
  "priority": 10,
  "active": true,
  "metadata": {
    "tags": ["development", "ai", "deployment"]
  }
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Master context updated successfully",
  "data": {
    "id": "abc123xyz",
    "context_type": "goal",
    "content": "Build and deploy a production-ready AI assistant API",
    "priority": 10,
    "active": true,
    "metadata": {
      "tags": ["development", "ai", "deployment"]
    },
    "created_at": "2025-11-25T10:30:00Z",
    "updated_at": "2025-11-25T10:35:00Z"
  },
  "timestamp": "2025-11-25T10:35:00Z"
}
```

---

### Delete Master Context

#### DELETE /api/v1/contexts/:id

Delete a master context.

**Response:** `204 No Content`

---

### Toggle Active Status

#### PATCH /api/v1/contexts/:id/toggle

Toggle the active status of a master context.

**Response:** `200 OK`
```json
{
  "success": true,
  "message": "Master context status toggled successfully",
  "data": {
    "id": "abc123xyz",
    "context_type": "goal",
    "content": "Build a production-ready AI assistant API",
    "priority": 9,
    "active": false,
    "metadata": {},
    "created_at": "2025-11-25T10:30:00Z",
    "updated_at": "2025-11-25T10:40:00Z"
  },
  "timestamp": "2025-11-25T10:40:00Z"
}
```

---

## Frontend Integration

### JavaScript/TypeScript Example

```typescript
const API_BASE_URL = 'http://localhost:8080';

// Fetch all active goals
async function fetchActiveGoals() {
  const response = await fetch(
    `${API_BASE_URL}/api/v1/contexts?context_type=goal&active=true`
  );
  const data = await response.json();
  
  if (data.success) {
    return data.data;
  } else {
    throw new Error(data.error.message);
  }
}

// Create a new context
async function createContext(context) {
  const response = await fetch(`${API_BASE_URL}/api/v1/contexts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(context),
  });
  
  const data = await response.json();
  
  if (!data.success) {
    throw new Error(data.error.message);
  }
  
  return data.data;
}

// Update a context
async function updateContext(id, updates) {
  const response = await fetch(`${API_BASE_URL}/api/v1/contexts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });
  
  const data = await response.json();
  
  if (!data.success) {
    throw new Error(data.error.message);
  }
  
  return data.data;
}

// Delete a context
async function deleteContext(id) {
  const response = await fetch(`${API_BASE_URL}/api/v1/contexts/${id}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    throw new Error('Failed to delete context');
  }
}

// Toggle active status
async function toggleContext(id) {
  const response = await fetch(`${API_BASE_URL}/api/v1/contexts/${id}/toggle`, {
    method: 'PATCH',
  });
  
  const data = await response.json();
  
  if (!data.success) {
    throw new Error(data.error.message);
  }
  
  return data.data;
}
```

---

## CORS Configuration

The API currently allows all origins for development. In production, CORS will be configured to allow only specific origins.

---

## Rate Limiting

Currently, there is no rate limiting. This will be added in future versions.

---

## Versioning

The API is currently at version 1 (`/api/v1`). Breaking changes will result in a new version path.

---

## Coming Soon

The following features are planned for future releases:

- **Projects Management** - CRUD operations for projects
- **Tasks Management** - Task tracking and management
- **Conversations Management** - Chat history and context
- **Decisions Management** - Decision tracking
- **Authentication** - JWT-based authentication
- **WebSocket/SSE** - Real-time updates
- **File Upload** - Attachment support
- **Search** - Full-text and semantic search

---

## Support

For questions or issues, please refer to:
- **Swagger Documentation**: http://localhost:8080/swagger/index.html
- **GitHub Issues**: [Project Repository]

---

## Version History

### v1.0.0 (Current)
- Master Context Management (CRUD)
- Health check endpoint
- Standardized response format
- Swagger documentation

# Herta Puppet System Database Schema

## Memory & Database Design

This schema implements a **Multi-Store Architecture**, using PostgreSQL for structured data, Vector DB for semantic search, and NATS KV for ephemeral state.

---

## 0. NATS JetStream (Event Store)

**Purpose**: Primary ingestion point for all WhatsApp messages before processing.

### Stream Configuration
```javascript
// NATS JetStream Stream Definition
{
  "name": "WHATSAPP_MESSAGES",
  "subjects": ["whatsapp.messages.>"],
  "retention": "limits",
  "max_age": 2592000000000000, // 30 days in nanoseconds
  "max_msgs": 1000000,
  "storage": "file",
  "discard": "old"
}
```

### Message Format
```json
{
  "jid": "1234567890@s.whatsapp.net",
  "timestamp": "2025-01-15T10:30:00Z",
  "message_id": "3EB0ABC123...",
  "content": "Message text here",
  "media_type": null,
  "is_from_me": false,
  "metadata": {
    "device": "android",
    "quoted_message_id": null
  }
}
```

### Consumer Groups
- **postgres-writer**: Processes and stores messages in PostgreSQL
- **vector-indexer**: Extracts and indexes in Vector DB
- **notification-handler**: Triggers web app notifications (WebSocket/SSE)

---

## 1. CRM (Long-Term Memory) - PostgreSQL

**Purpose**: Context Engineering Source - Stores who people are, so Herta knows how to prioritize them.

```sql
CREATE TABLE contacts (
    jid VARCHAR(50) PRIMARY KEY,        -- WhatsApp ID
    name VARCHAR(100),                  -- Contact name
    tier VARCHAR(20),                   -- Priority tier: 'VIP', 'Client', 'Family', 'Ignore'
    notes TEXT,                         -- Context notes, e.g., "Project Lead for X. Prefer concise texts."
    last_active TIMESTAMP               -- Last interaction timestamp
);
```

### Usage Examples
- **VIP contacts**: Get immediate notifications
- **Client contacts**: Filtered and summarized appropriately
- **Family contacts**: Personal context handling
- **Ignore tier**: Automatic filtering of spam/unwanted contacts

---

## 2. Chat Logs (Short-Term Memory)

**Purpose**: Used to build the immediate Context Window for the LLM.

```sql
CREATE TABLE message_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contact_jid VARCHAR(50) REFERENCES contacts(jid),
    role VARCHAR(10),                   -- 'user' or 'assistant'
    content TEXT,                       -- Message content
    timestamp TIMESTAMP DEFAULT NOW()
);
```

### Key Features
- **Episodic Memory**: Maintains conversation history
- **Context Building**: Provides recent context for LLM responses
- **Audit Trail**: Complete message history for all interactions

---

## 3. Tasks (Project Manager Domain)

**Purpose**: Structured output from the Planning Pattern.

```sql
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200),                 -- Task description
    status VARCHAR(20),                 -- 'TODO', 'IN_PROGRESS', 'DONE'
    assigned_agent VARCHAR(50),         -- e.g., 'frontend', 'backend'
    due_date TIMESTAMP                  -- Task deadline
);
```

### Workflow
1. Project Manager receives high-level goal
2. Decomposes into atomic tasks
3. Assigns to appropriate agent
4. Tracks progress and deadlines

---

## 4. Journal (Mentor Output)

**Purpose**: Structured knowledge storage from Reflection sessions.

```sql
CREATE TABLE journal_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    topic VARCHAR(200),                 -- Session topic
    summary TEXT,                       -- Markdown-formatted insights
    action_items JSONB,                 -- Structured action items
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Use Cases
- **Learning Sessions**: Capture insights from brainstorming
- **Decision Records**: Document reasoning and outcomes
- **Knowledge Base**: Build searchable wisdom over time
- **Action Tracking**: Extract and follow up on commitments

---

## Database Indexes (Recommended)

```sql
-- Optimize contact lookups
CREATE INDEX idx_contacts_tier ON contacts(tier);
CREATE INDEX idx_contacts_last_active ON contacts(last_active);

-- Speed up message history queries
CREATE INDEX idx_message_history_contact ON message_history(contact_jid);
CREATE INDEX idx_message_history_timestamp ON message_history(timestamp DESC);

-- Task management queries
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_due_date ON tasks(due_date);
CREATE INDEX idx_tasks_assigned_agent ON tasks(assigned_agent);

-- Journal searches
CREATE INDEX idx_journal_created_at ON journal_entries(created_at DESC);
CREATE INDEX idx_journal_topic ON journal_entries(topic);
```

---

## 5. NATS KV Store (Ephemeral Memory)

**Purpose**: Fast, temporary storage for session state and agent working memory.

### Key Buckets

#### Session Context
```
Bucket: "session_context"
TTL: 1 hour
Keys: "session:{jid}:context"

Example Value:
{
  "last_messages": ["msg1", "msg2", "msg3"],
  "current_topic": "project planning",
  "active_agent": "project_manager",
  "sentiment": "focused"
}
```

#### Agent State
```
Bucket: "agent_state"
TTL: 30 minutes
Keys: "agent:{agent_name}:state"

Example Value:
{
  "status": "busy",
  "current_task": "research_task_123",
  "working_memory": {...},
  "last_active": "2025-01-15T10:30:00Z"
}
```

#### System Config
```
Bucket: "system_config"
TTL: No expiry (manual management)
Keys: "config:{component}"

Example Value:
{
  "llm_provider": "gemini",
  "max_context_messages": 20,
  "notification_quiet_hours": {"start": "22:00", "end": "07:00"}
}
```

---

## 6. Vector Database (Semantic Memory)

**Purpose**: Semantic search and RAG (Retrieval Augmented Generation) for intelligent context lookup.

### Collection Schema
```
Collection: "knowledge_base"

Vector Dimensions: 768 (or based on embedding model)

Metadata:
{
  "text": "Original text content",
  "source": "journal_entry | conversation | document",
  "source_id": "UUID reference to original record",
  "timestamp": "2025-01-15T10:30:00Z",
  "contact_jid": "optional - if from conversation",
  "tags": ["project_x", "technical", "decision"]
}
```

### Usage Patterns
- **Conversation History**: Semantic search across past conversations
- **Journal Search**: Find relevant insights by meaning, not just keywords
- **Context Retrieval**: Pull relevant information for agent decision-making

---

## Storage Architecture Comparison

| Store Type | Use Case | Speed | Durability | Query Type |
|------------|----------|-------|------------|------------|
| **NATS JetStream** | Message ingestion, event sourcing | Very High | High (file-based) | Stream/sequence |
| **NATS KV** | Session state, cache | Extreme | Low (TTL-based) | Key-value |
| **PostgreSQL** | Structured data, relationships | Medium | Very High | SQL, complex joins |
| **Vector DB** | Semantic search, RAG | High | High | Similarity/cosine |

---

## Memory Pattern: Multi-Store Strategy

| Type | Store | Purpose | Lifespan | Access Pattern |
|------|-------|---------|----------|----------------|
| **Raw Events** | NATS JetStream | Immutable message log | 30 days | Sequential, replay |
| **Ephemeral** | NATS KV | Session context | Minutes-Hours | Key-value, fast read |
| **Structured** | PostgreSQL | CRM, Tasks, Journal | Permanent | SQL queries, joins |
| **Semantic** | Vector DB | Knowledge retrieval | Permanent | Similarity search |

---

## Data Flow Between Stores

```
WhatsApp Message
      ↓
NATS JetStream (ingestion)
      ↓
   ┌──┴──┐
   │     │
   ↓     ↓
NATS KV  PostgreSQL
(cache)  (structured)
         ↓
    Vector DB
    (semantic)
```

### Write Patterns
1. **Immediate**: WhatsApp → NATS JetStream (< 1ms)
2. **Async Processing**: JetStream → PostgreSQL (< 100ms)
3. **Background Indexing**: PostgreSQL → Vector DB (seconds)
4. **Session Caching**: Active context → NATS KV (< 1ms)

### Read Patterns (General Manager Lookup)
1. **Hot Data**: NATS KV (< 1ms) - current session
2. **Structured Query**: PostgreSQL (< 10ms) - contacts, tasks
3. **Semantic Search**: Vector DB (< 50ms) - relevant context
4. **Historical**: NATS JetStream replay (on-demand)

---

## Future Enhancements

### Data & Storage
- **Distributed Deployment**: NATS clustering for high availability
- **Cold Storage**: Archive old JetStream messages to S3/object storage
- **Multi-Tenant**: Separate NATS streams per user/workspace
- **Backup Strategy**: PostgreSQL point-in-time recovery + NATS snapshots

### Performance
- **Read Replicas**: PostgreSQL replicas for heavy read workloads
- **Vector Indexing**: Optimize vector DB indexes (HNSW, IVF)
- **KV Tiering**: Hot/warm data strategy in NATS KV
- **Query Caching**: Application-level cache with Redis fallback

### Intelligence
- **Message Classification**: Auto-categorize messages in JetStream
- **Priority Queue**: Smart routing in NATS based on importance
- **Anomaly Detection**: Alert on unusual patterns from stream analytics
- **Conversation Summarization**: Periodic summaries stored in Vector DB

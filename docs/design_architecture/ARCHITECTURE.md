# Herta Puppet System Architecture

## System Design & Data Flow

### 1. High-Level Overview

The Herta Puppet System is an event-driven, local-first productivity engine with a **flexible agent hierarchy**. Agents operate at different levels with fluid collaboration patterns rather than strict supervision.

---

### 2. Core Components

#### **The Master (User)**
Interacts via a custom Web App and WhatsApp.

#### **The Brain (Golang Binary)**
A single executable handling all logic, hosting the agents and API.

#### **The Ears (whatsmeow)**
A library embedded in the binary that listens to WhatsApp events in real-time.

#### **The Message Bus (NATS/NATS JetStream)**
Event streaming and message queue handling all async communication and event processing.

#### **The Memory (PostgreSQL)**
A relational database storing processed data, structured information, and long-term knowledge.

#### **The Vector Memory (Vector DB)**
Semantic search and context retrieval for intelligent information lookup.

---

### 3. Agent Hierarchy

**Tier 1 (Senior Level) - Peer Collaboration**
- General Manager (Secretary/Coordinator) - Dual-mode operation
- Researcher (Information Specialist)
- Strategic Advisor (Business + Technical Strategy)

**Tier 2 (Execution Level)**
- Project Manager(s) (Task Executors with Learning Capability)

*Note: The hierarchy is flexible and agents can interact laterally. Senior agents collaborate as peers, while Project Managers report to any senior agent as needed.*

**Consciousness Model:**
- **Internal Agents** (General Manager, Researcher, partial Strategic Advisor): Fragments of Master's consciousness
- **External Agent** (Strategic Advisor): Provides outside perspective, challenges assumptions
- **Automation** (Project Manager): Cell-level execution, minimal autonomy

---

### 4. Data Flow (The "Herta Puppet Loop")

```
┌─────────────────────────────────────────────────────────────┐
│                    INPUT (WhatsApp Message)                  │
│                  Received via whatsmeow                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                  NATS JETSTREAM / NATS                       │
│  • Message stored in event stream                           │
│  • Decoupled from immediate processing                      │
│  • Enables async handling and replay                        │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   BACKGROUND PROCESSING                      │
│  • Messages processed from NATS queue                       │
│  • Data enrichment and structuring                          │
│  • Stored into PostgreSQL when ready                        │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              GENERAL MANAGER (Secretary Role)                │
│  • Looks up context from multiple sources:                  │
│    - PostgreSQL (structured data)                           │
│    - Vector DB (semantic search)                            │
│    - NATS KV Store (real-time state)                        │
│    - NATS features (message history, etc.)                  │
│  • Coordinates information for agents                       │
│  • Does NOT route - acts as information hub                 │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    AGENT COLLABORATION                       │
│  Senior Agents (Peer Level):                                │
│  • General Manager coordinates information flow             │
│  • Researcher gathers and synthesizes data                  │
│  • Mentor provides strategic guidance                       │
│                                                              │
│  Execution Agent:                                            │
│  • Project Manager(s) execute tasks from senior agents      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    PERSISTENCE & STATE                       │
│  Write operations to:                                        │
│  • PostgreSQL (long-term structured data)                   │
│  • NATS KV Store (ephemeral state, caching)                 │
│  • NATS JetStream (event log, audit trail)                  │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    OUTPUT / RESPONSE                         │
│  • Reply via WhatsApp (whatsmeow)                           │
│  • Real-time updates to Web App (WebSocket/SSE)             │
│  • Update task status in database                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Key Design Principles

1. **Event-Driven**: Powered by NATS for async message handling
2. **Local-First**: All data stored locally for privacy and control
3. **Flat Hierarchy**: Senior agents collaborate as peers; flexible relationships
4. **Decoupled Processing**: WhatsApp ingestion separate from business logic
5. **Multi-Modal Memory**: PostgreSQL, Vector DB, and NATS KV for different data types
6. **Secretary Pattern**: General Manager coordinates information, not routing decisions

---

## Technology Stack

- **Backend**: Go (Golang)
- **WhatsApp Integration**: whatsmeow library
- **Message Bus**: NATS / NATS JetStream
- **Database**: PostgreSQL (structured data)
- **Vector Store**: Vector DB (semantic search)
- **Key-Value Store**: NATS KV Store (ephemeral state)
- **Web App**: React/Vue/Svelte
- **LLM Provider**: Gemini/Moonshot

---

## NATS Features Utilization

### NATS JetStream
- **Event Sourcing**: All WhatsApp messages stored as immutable events
- **Message Replay**: Can reprocess messages for debugging or analysis
- **Stream Processing**: Multiple consumers can process messages independently
- **Persistence**: Durable message storage with configurable retention

### NATS KV Store
- **Session State**: Temporary conversation context
- **Cache Layer**: Frequently accessed data for quick lookup
- **Agent State**: Current working state of agents
- **Configuration**: Dynamic system configuration

### NATS Core
- **Pub/Sub**: Agent-to-agent communication
- **Request/Reply**: Synchronous coordination when needed
- **Work Queues**: Load distribution for parallel processing

---

## Data Store Selection Guide

| Data Type | Storage | Rationale |
|-----------|---------|-----------|
| Raw WhatsApp messages | NATS JetStream | Event sourcing, replay capability |
| Processed conversations | PostgreSQL | Structured queries, relationships |
| Contact information | PostgreSQL | Relational integrity, ACID |
| Task management | PostgreSQL | Complex queries, transactions |
| Semantic search | Vector DB | Similarity search, RAG |
| Session state | NATS KV | Fast access, auto-expiry |
| Agent working memory | NATS KV | Ephemeral, high-speed access |
| Configuration | NATS KV | Dynamic updates, distributed |

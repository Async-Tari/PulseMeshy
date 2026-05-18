# PulseMeshy

**Offline-first mesh relay infrastructure for Stellar transactions**

PulseMesh is a decentralized platform enabling resilient blockchain transaction delivery in low-connectivity regions. It combines a modern web dashboard, backend relay orchestration, and Soroban smart contracts to create, queue, relay, and synchronize transactions across unstable networks using peer-to-peer mesh communication.

## Table of Contents

- [Vision & Problem](#vision--problem)
- [Solution](#solution)
- [Use Cases](#use-cases)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Development](#development)
- [Architecture](#architecture)
- [API Documentation](#api-documentation)
- [Smart Contracts](#smart-contracts)
- [Contributing](#contributing)
- [License](#license)

## Vision & Problem

### The Challenge

Billions of people live in regions with unstable internet connectivity, expensive data plans, or frequent outages. Traditional blockchain applications require constant connectivity and fail catastrophically when networks are unavailable. This creates a digital divide where communities most in need of financial services cannot reliably access them.

### Why This Matters

- **Rural Communities**: Limited infrastructure means unreliable connectivity
- **Disaster Zones**: Natural disasters destroy network infrastructure
- **Developing Regions**: High data costs make continuous connectivity prohibitive
- **Humanitarian Operations**: Aid organizations need reliable transaction systems in challenging environments

## Solution

PulseMesh solves this through **offline-first architecture** with **mesh relay capabilities**:

### Core Features

1. **Offline Transaction Creation**: Users create and sign transactions locally without internet
2. **Local Queue Management**: Transactions are stored in IndexedDB for later synchronization
3. **Peer-to-Peer Relay**: Nearby peers can relay transactions across the mesh network
4. **Automatic Synchronization**: When connectivity returns, transactions sync automatically
5. **Conflict Resolution**: Smart contract layer prevents double-spending and conflicts
6. **Relay Verification**: Soroban contracts verify relay proofs and transaction validity

### How It Works

```
User (Offline)
    ↓
Create & Sign Transaction (Local)
    ↓
Store in Queue (IndexedDB)
    ↓
Relay to Nearby Peers (Mesh Network)
    ↓
Peers Propagate Transaction
    ↓
When Online: Sync with Stellar Network
    ↓
Smart Contract Verification
    ↓
Transaction Confirmed
```

## Use Cases

- **Rural Payments**: Farmers and merchants in remote areas can transact without constant connectivity
- **Disaster Recovery**: Emergency responders can coordinate financial operations during infrastructure failures
- **Humanitarian Aid**: NGOs can distribute funds and track transactions in challenging environments
- **Community Marketplaces**: Local economies can function independently of centralized infrastructure
- **Remote Healthcare**: Clinics can process patient payments and insurance claims offline
- **Offline Merchant Settlement**: Retailers can batch transactions and sync when convenient

## Project Structure

```
pulsemesh/
├── frontend/                 # Next.js web dashboard
│   ├── src/
│   │   ├── app/             # Next.js app directory
│   │   ├── components/      # React components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # Utilities (IndexedDB, etc)
│   │   ├── services/        # API client
│   │   ├── store/           # Zustand state management
│   │   ├── styles/          # Global styles
│   │   ├── types/           # TypeScript types
│   │   └── utils/           # Helper functions
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── Dockerfile
│   └── README.md
│
├── backend/                  # Node.js relay orchestration
│   ├── src/
│   │   ├── routes/          # API endpoints
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Express middleware
│   │   ├── sockets/         # WebSocket handlers
│   │   ├── storage/         # Database operations
│   │   ├── sync/            # Synchronization engine
│   │   └── index.ts         # Entry point
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   ├── .env.example
│   └── README.md
│
├── contract/                 # Soroban smart contracts
│   ├── src/
│   │   ├── lib.rs           # Main contract
│   │   ├── storage.rs       # Storage operations
│   │   ├── events.rs        # Event definitions
│   │   ├── transaction.rs   # Transaction logic
│   │   ├── relay.rs         # Relay verification
│   │   └── validation.rs    # Validation rules
│   ├── tests/
│   ├── Cargo.toml
│   ├── Makefile
│   └── README.md
│
├── docker-compose.yml        # Local development environment
├── .gitignore
├── LICENSE
└── README.md
```

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Offline Storage**: Dexie (IndexedDB wrapper)
- **Blockchain**: Stellar SDK
- **Features**: PWA support, offline-first

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL (Prisma ORM)
- **Cache**: Redis
- **Real-time**: WebSockets
- **Blockchain**: Stellar SDK

### Smart Contracts
- **Language**: Rust
- **Platform**: Soroban (Stellar smart contracts)
- **Features**: Relay verification, transaction validation, conflict prevention

## Quick Start

### Prerequisites

- Node.js 18+ ([download](https://nodejs.org))
- Rust 1.70+ ([install](https://rustup.rs))
- Docker & Docker Compose ([install](https://docs.docker.com/get-docker))
- Stellar CLI ([install](https://developers.stellar.org/docs/tools/stellar-cli))

### Installation

```bash
# Clone repository
git clone https://github.com/yourusername/pulsemesh.git
cd pulsemesh

# Install dependencies
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
cd contract && cargo build && cd ..
```

### Environment Setup

```bash
# Backend configuration
cd backend
cp .env.example .env
# Edit .env with your settings
cd ..
```

### Start Development Environment

```bash
# Option 1: Using Docker Compose (recommended)
docker-compose up

# Option 2: Manual startup
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev

# Terminal 3 - Contract (optional)
cd contract
cargo build
```

Access the dashboard at `http://localhost:3000`

## Development

### Frontend Development

```bash
cd frontend

# Development server
npm run dev

# Build for production
npm run build

# Type checking
npm run type-check

# Linting
npm run lint
```

### Backend Development

```bash
cd backend

# Development server with hot reload
npm run dev

# Build
npm run build

# Database migrations
npx prisma migrate dev

# Type checking
npm run type-check
```

### Smart Contract Development

```bash
cd contract

# Build WASM
make build

# Run tests
make test

# Format code
make fmt

# Lint
make lint
```

## Architecture

### Offline-First Design

PulseMesh prioritizes local-first operation:
- Transactions created and signed locally
- IndexedDB stores pending transactions
- Automatic sync when connectivity available
- Conflict resolution via smart contracts

### Mesh Network

Peer-to-peer relay network:
- Peers discover each other via WebSocket
- Transactions propagated across mesh
- Redundant paths ensure delivery
- Heartbeat monitoring tracks peer health

### Synchronization Engine

Intelligent sync reconciliation:
- Detects duplicate transactions
- Resolves conflicts via smart contracts
- Batches transactions for efficiency
- Handles network interruptions gracefully

## API Documentation

### Transactions Endpoint

```
GET  /transactions           # List all transactions
POST /transactions           # Create new transaction
GET  /transactions/:id       # Get transaction details
```

### Peers Endpoint

```
GET  /peers                  # List online peers
POST /peers                  # Register new peer
```

### Sync Endpoint

```
GET  /sync/status            # Get synchronization status
POST /sync/reconcile         # Reconcile pending transactions
```

### WebSocket Events

```
transaction:created          # New transaction created
transaction:synced           # Transaction synchronized
peer:connected               # Peer joined network
peer:disconnected            # Peer left network
sync:started                 # Synchronization started
sync:completed               # Synchronization completed
```

## Smart Contracts

### Core Functions

- `verify_relay()`: Verify relay proof validity
- `validate_transaction()`: Validate transaction integrity
- `record_relay()`: Record relay event on-chain
- `get_relay_status()`: Query relay status

### Features

- Relay reward mechanism
- Transaction replay protection
- Delayed settlement logic
- Multi-relay confirmation
- Peer trust scoring

## Contributing

We welcome contributions across all areas:

- **Frontend**: UI/UX improvements, offline features
- **Backend**: Relay optimization, sync algorithms
- **Smart Contracts**: Verification logic, security
- **Documentation**: Guides, examples, tutorials

---

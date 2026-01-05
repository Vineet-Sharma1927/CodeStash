# CodeStash - A Modern Code Snippet Manager

## 🎯 What is CodeStash?

CodeStash is a full-stack web application that helps developers save, organize, share, and discover code snippets. Think of it as a smart library where you can store your useful code snippets, search for similar code snippets using AI, and even ask questions about your code to get instant explanations.

## 🌟 Main Features

1. **Save Code Snippets** - Store your code with a title, language, and optional tags
2. **Public/Private Snippets** - Choose to share your snippets publicly or keep them private
3. **AI-Powered Similar Code Search** - Find related code snippets using semantic similarity (machine learning)
4. **Code Explanation** - Ask questions about any code snippet and get AI-generated explanations
5. **Like System** - Like your favorite snippets
6. **GitHub Authentication** - Sign in securely using your GitHub account
7. **Personal Dashboard** - View and manage all your snippets in one place

---

## 🏗️ Project Architecture

CodeStash is built using a **monorepo** structure with **microservices architecture**. This means all code lives in one repository but is organized into separate, independent services that work together.

### High-Level Architecture:
```
┌─────────────┐         ┌──────────────┐
│   Browser   │ ◄────► │   Next.js    │
│  (Frontend) │         │  Web App     │
└─────────────┘         └──────┬───────┘
                               │
                    ┌──────────┼──────────────┐
                    │          │              │
              ┌─────▼────┐ ┌──▼────┐   ┌────▼────┐
              │PostgreSQL│ │FastAPI│   │  Redis  │
              │  (Main   │ │Backend│   │ (Cache) │
              │Database) │ │ API   │   └─────────┘
              └──────────┘ └───┬───┘
                               │
                          ┌────▼────┐
                          │ Qdrant  │
                          │(Vector  │
                          │  DB)    │
                          └─────────┘
```

---

## 📁 Project Structure Explained

### Root Level Files

- **`package.json`** - Main configuration file that defines project dependencies and scripts for the entire monorepo
- **`turbo.json`** - Configuration for TurboRepo (a tool that makes building multiple packages faster)
- **`docker-compose.yml`** - Docker configuration that runs all services together (frontend, backend, databases)

### Folder Organization

```
CodeStash/
├── apps/                    # Applications (frontend & backend services)
│   └── web/                # Next.js frontend application
├── codestash-api/          # Python FastAPI backend service
└── packages/               # Shared code used by multiple apps
    ├── db/                # Database configuration and utilities
    ├── types/             # TypeScript type definitions
    └── ui/                # Shared UI components
```

---

## 🧩 Technology Stack (What Each Tool Does)

### Frontend Technologies

#### 1. **Next.js 14** (`apps/web/`)
- **What it is**: A React framework for building modern web applications
- **Why we use it**: Provides server-side rendering (faster loading), file-based routing (easy navigation), and API routes (backend endpoints in the same app)
- **What it does in this project**: Serves the user interface, handles routing between pages (home, create snippet, dashboard), and manages authentication

#### 2. **React 18**
- **What it is**: A JavaScript library for building user interfaces
- **Why we use it**: Component-based architecture makes code reusable and easy to maintain
- **What it does in this project**: Powers all interactive UI elements like buttons, forms, and dynamic content

#### 3. **TypeScript**
- **What it is**: JavaScript with type checking
- **Why we use it**: Catches errors before running the code, makes code more reliable and easier to understand
- **What it does in this project**: Used throughout the frontend and shared packages for type safety

#### 4. **Tailwind CSS**
- **What it is**: A utility-first CSS framework
- **Why we use it**: Quickly style components without writing custom CSS files
- **What it does in this project**: Styles all UI components with classes like `bg-blue-500`, `p-4`, `rounded-lg`

#### 5. **NextAuth.js**
- **What it is**: Authentication library for Next.js applications
- **Why we use it**: Handles complex authentication flows easily
- **What it does in this project**: Manages GitHub OAuth login, creates user sessions, and protects routes

#### 6. **SWR (stale-while-revalidate)**
- **What it is**: React hook library for data fetching
- **Why we use it**: Automatically caches data, refetches in background, and keeps UI in sync
- **What it does in this project**: Fetches snippet lists, related snippets, and handles real-time updates

### Backend Technologies

#### 7. **FastAPI** (`codestash-api/`)
- **What it is**: Modern Python web framework for building APIs
- **Why we use it**: Fast, easy to use, automatic API documentation
- **What it does in this project**: Currently provides a simple REST API for snippets (can be extended for more features)

#### 8. **Python 3**
- **What it is**: Programming language
- **Why we use it**: Great for backend services, data processing, and AI/ML integration
- **What it does in this project**: Powers the FastAPI backend service

### Database Technologies

#### 9. **PostgreSQL**
- **What it is**: Powerful open-source relational database
- **Why we use it**: Reliable, supports complex queries, and has excellent data integrity
- **What it does in this project**: Stores all application data:
  - Users (id, name, email, profile image)
  - Snippets (code, title, language, likes, timestamps)
  - Tags (for categorizing snippets)
  - Sessions and accounts (for authentication)

#### 10. **Prisma ORM**
- **What it is**: Object-Relational Mapping tool for databases
- **Why we use it**: Simplifies database queries with a clean TypeScript API instead of writing raw SQL
- **What it does in this project**: 
  - Defines database schema (`schema.prisma`)
  - Generates TypeScript types automatically
  - Provides easy-to-use query methods like `prisma.snippet.findMany()`

#### 11. **Redis**
- **What it is**: In-memory data store (super fast cache)
- **Why we use it**: Stores frequently accessed data in RAM for instant retrieval
- **What it does in this project**: Caches API responses to reduce database load and improve performance

#### 12. **Qdrant**
- **What it is**: Vector database for similarity search
- **Why we use it**: Stores and searches embeddings (mathematical representations of code)
- **What it does in this project**: Enables "find similar snippets" feature using AI embeddings

### AI & Machine Learning

#### 13. **@xenova/transformers**
- **What it is**: JavaScript library that runs machine learning models in the browser or Node.js
- **Why we use it**: Generates embeddings (vector representations) from text without needing a separate AI service
- **What it does in this project**: 
  - Uses the `all-MiniLM-L6-v2` model
  - Converts code snippets into 384-dimensional vectors
  - These vectors capture the semantic meaning of code
  - Stored in the `embedding` field in the database

#### 14. **Google Generative AI (Gemini)**
- **What it is**: Google's large language model API
- **Why we use it**: Provides intelligent code explanations
- **What it does in this project**: 
  - Uses `gemini-2.5-flash` model
  - Answers user questions about code snippets
  - Generates explanations in Markdown format

### Development Tools

#### 15. **TurboRepo**
- **What it is**: Build system for JavaScript/TypeScript monorepos
- **Why we use it**: Makes building multiple packages faster with intelligent caching
- **What it does in this project**: Orchestrates building the web app and shared packages efficiently

#### 16. **Docker & Docker Compose**
- **What it is**: Containerization platform
- **Why we use it**: Packages the entire application with all dependencies in isolated containers
- **What it does in this project**: 
  - Runs all services (Next.js, FastAPI, PostgreSQL, Redis, Qdrant) together
  - Ensures consistent environment across different computers
  - Makes deployment simple

#### 17. **npm Workspaces**
- **What it is**: Feature of npm for managing monorepos
- **Why we use it**: Shares dependencies across packages, saves disk space
- **What it does in this project**: Links `apps/*` and `packages/*` together so they can import from each other

---

## 📦 Detailed Package Breakdown

### `apps/web/` - Next.js Frontend Application

**Purpose**: The user-facing web application

**Key Files**:
- **`src/app/layout.tsx`** - Root layout that wraps all pages
- **`src/app/page.tsx`** - Homepage showing public snippets
- **`src/app/create/page.tsx`** - Form to create new snippets
- **`src/app/dashboard/page.tsx`** - User's personal snippet dashboard
- **`src/app/snippet/[id]/page.tsx`** - Individual snippet detail page

**API Routes** (`src/app/api/`):
- **`auth/[...nextauth]/route.ts`** - Handles GitHub OAuth authentication
- **`snippets/route.ts`** - GET (search snippets) and POST (create snippet)
- **`snippets/[id]/route.ts`** - GET, UPDATE, DELETE individual snippets
- **`snippets/[id]/like/route.ts`** - POST to like a snippet
- **`snippets/[id]/related/route.ts`** - GET similar snippets using embeddings
- **`snippets/[id]/explain/route.ts`** - POST to get AI explanation of code

**Features/Components**:
- **`features/auth/config.ts`** - NextAuth configuration with GitHub provider
- **`features/snippets/components/LikeButton.tsx`** - Interactive like button
- **`features/snippets/components/RelatedSnippets.tsx`** - Shows similar code snippets
- **`features/snippets/components/SnippetExplainer.tsx`** - AI-powered Q&A about code
- **`features/snippets/components/SnippetList.tsx`** - Displays list of snippets

### `codestash-api/` - FastAPI Backend

**Purpose**: Python-based REST API service (extensible for future features)

**Key Files**:
- **`main.py`** - FastAPI application with basic CRUD endpoints
- **`schemas.py`** - Pydantic models for request/response validation
- **`requirements.txt`** - Python dependencies

**Current Functionality**:
- Simple in-memory snippet storage (demo)
- Can be extended for microservices architecture

### `packages/db/` - Database Package

**Purpose**: Centralized database configuration and utilities

**Key Files**:
- **`prisma/schema.prisma`** - Database schema definition
  - Defines tables: User, Snippet, Tag, Account, Session
  - Specifies relationships between tables
  - Includes embedding field for vector storage

- **`scripts/generate-embeddings.ts`** - Script to generate embeddings
  - Finds snippets without embeddings
  - Uses `all-MiniLM-L6-v2` model
  - Converts code into 384-dimensional vectors
  - Saves vectors to database as `Bytes`

- **`utils/data-prep.ts`** - Prepares text for embedding generation
  - Combines title, code, and language into one text chunk
  - Optimizes for better embedding quality

**Exports**:
- `prisma` - Prisma client instance for database queries

### `packages/types/` - Shared TypeScript Types

**Purpose**: Type definitions used across multiple packages

**Key Files**:
- **`src/index.ts`** - Exports common types like `Snippet`, `User`, `Tag`

**Why it's separate**: Allows both frontend and backend to use the same types, preventing inconsistencies

### `packages/ui/` - Shared UI Components

**Purpose**: Reusable React components (currently minimal, can be expanded)

---

## 🔄 How the Application Flows

### User Journey 1: Viewing Public Snippets

1. User visits homepage (`/`)
2. Next.js server fetches public snippets from PostgreSQL using Prisma
3. Snippets are rendered on the page with title, language, author, and likes
4. User clicks on a snippet to view full details
5. Individual snippet page loads with syntax-highlighted code

### User Journey 2: Creating a Snippet

1. User clicks "Sign In" and authenticates with GitHub
2. NextAuth creates a session and stores it in PostgreSQL
3. User navigates to `/create`
4. User fills out the form (title, code, language, tags, public/private)
5. Form submits to `/api/snippets` (POST)
6. API validates user session
7. Prisma creates new snippet in PostgreSQL
8. User is redirected to their dashboard

### User Journey 3: Finding Similar Snippets

1. User views a snippet detail page
2. `RelatedSnippets` component fetches `/api/snippets/[id]/related`
3. API retrieves the snippet's embedding from database
4. API fetches all other snippets with embeddings
5. Calculates cosine similarity between vectors
6. Returns top 3 most similar snippets
7. Component displays related snippets below the main code

**How Cosine Similarity Works**:
- Each snippet is represented as a 384-dimensional vector
- Vectors that point in similar directions are semantically related
- Formula: `similarity = (A · B) / (||A|| × ||B||)`
- Result ranges from -1 (opposite) to 1 (identical)

### User Journey 4: Asking About Code

1. User types a question in the "Ask about this snippet" box
2. Question is sent to `/api/snippets/[id]/explain` (POST)
3. API retrieves the snippet's code and language from database
4. Constructs a prompt: system instructions + code context + user question
5. Sends prompt to Google Gemini AI
6. AI generates Markdown-formatted explanation
7. Response is displayed below the question using `react-markdown`

---

## 🛠️ Setup & Installation Guide

### Prerequisites

You need these installed on your computer:
- **Node.js** (v18 or higher) - JavaScript runtime
- **npm** (v10 or higher) - Package manager
- **Docker Desktop** - For running containers
- **Git** - For cloning the repository

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd CodeStash
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all packages for the web app and shared packages.

### Step 3: Set Up Environment Variables

Create a file called `.env` in the root directory:

```env
# Database connection
DATABASE_URL="postgresql://codestash:codestash123@localhost:5432/codestash"

# GitHub OAuth (get from https://github.com/settings/developers)
GITHUB_ID="your_github_client_id"
GITHUB_SECRET="your_github_client_secret"

# NextAuth secret (generate with: openssl rand -base64 32)
NEXTAUTH_SECRET="your_random_secret_key"
NEXTAUTH_URL="http://localhost:3000"

# Google AI API Key (get from https://makersuite.google.com/app/apikey)
GOOGLE_API_KEY="your_google_api_key"

# API URLs
INTERNAL_API_URL="http://localhost:8000"
NEXT_PUBLIC_API_URL="http://localhost:8000"
```

Also create `.env.local` in `apps/web/` with the same variables.

### Step 4: Start Docker Services

```bash
docker-compose up -d
```

This starts:
- PostgreSQL (port 5432)
- Redis (port 6379)
- Qdrant (port 6333)
- FastAPI backend (port 8000)
- Next.js frontend (port 3000)

### Step 5: Set Up Database

```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma db push

# (Optional) Seed database with sample data
npx prisma db seed
```

### Step 6: Generate Embeddings

After adding some snippets, run:

```bash
npm run generate-embeddings
```

This creates vector embeddings for all snippets, enabling similarity search.

### Step 7: Open the Application

Visit `http://localhost:3000` in your browser!

---

## 📝 Available Scripts

Run these from the root directory:

- **`npm run dev`** - Start all services in development mode
- **`npm run build`** - Build all packages for production
- **`npm run start`** - Start production server
- **`npm run lint`** - Check code for errors
- **`npm run format`** - Format code with Prettier
- **`npm run generate-embeddings`** - Generate vector embeddings for snippets

---

## 🗄️ Database Schema Explained

### User Table
Stores authenticated users.

| Field | Type | Description |
|-------|------|-------------|
| id | String | Unique user ID (cuid format) |
| name | String? | User's display name |
| email | String? | User's email (unique) |
| emailVerified | DateTime? | When email was verified |
| image | String? | Profile picture URL |

### Snippet Table
Stores code snippets.

| Field | Type | Description |
|-------|------|-------------|
| id | String | Unique snippet ID |
| title | String | Snippet title |
| code | String | Actual code content |
| language | String | Programming language |
| isPublic | Boolean | Public (true) or private (false) |
| likes | Int | Number of likes |
| embedding | Bytes? | 384-dimensional vector (Float32Array) |
| authorId | String | ID of user who created it |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

### Tag Table
Categorization system.

| Field | Type | Description |
|-------|------|-------------|
| id | String | Unique tag ID |
| name | String | Tag name (unique) |

**Relationships**:
- User → Snippets (one-to-many)
- Snippet → Tags (many-to-many)
- Snippet → User (many-to-one)

---

## 🧠 Key Concepts Explained

### What is a Monorepo?

A **monorepo** (monolithic repository) is a single repository that contains multiple projects or packages. 

**Benefits**:
- Share code easily between projects
- Change multiple packages in one commit
- Easier dependency management
- Single place for all code

**In CodeStash**:
- `apps/web` can import from `packages/db`
- `packages/types` is shared by frontend and backend
- All code is versioned together

### What are Embeddings?

**Embeddings** are mathematical representations of text or code as numbers.

**Simple explanation**:
- Take a piece of code: `function add(a, b) { return a + b; }`
- Convert it to a list of 384 numbers: `[0.12, -0.45, 0.87, ...]`
- These numbers capture the "meaning" of the code
- Similar code will have similar numbers

**Why useful**:
- Find similar code without exact keyword matching
- "Addition function" and "sum calculator" are semantically similar
- Enables smart search beyond simple text search

**In CodeStash**:
- Uses `all-MiniLM-L6-v2` model (384 dimensions)
- Stored as binary data in PostgreSQL
- Used for "Related Snippets" feature

### What is RAG (Retrieval-Augmented Generation)?

**RAG** combines database search with AI text generation.

**How it works**:
1. **Retrieval**: Get relevant information from database
2. **Augmentation**: Add this info to the AI prompt
3. **Generation**: AI generates response using the context

**In CodeStash's Explain Feature**:
1. User asks: "What does this function do?"
2. Retrieve snippet code from database
3. Send to AI: "Here's the code: [code]. Question: [question]"
4. AI generates explanation based on the actual code
5. Return explanation to user

**Why it's better**: AI has access to your specific code, not just general knowledge.

### What is Cosine Similarity?

**Cosine similarity** measures how similar two vectors are.

**Formula**: `similarity = cos(θ) = (A · B) / (||A|| × ||B||)`

**Simple explanation**:
- Imagine two arrows in space
- If they point in the same direction: similarity = 1
- If they point in opposite directions: similarity = -1
- If they're perpendicular: similarity = 0

**In CodeStash**:
```typescript
function cosineSimilarity(vecA: number[], vecB: number[]): number {
  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
  return dotProduct / (magnitudeA * magnitudeB);
}
```

---

## 🚀 Deployment Considerations

### Environment Variables for Production

Make sure to set these securely:
- Use strong `NEXTAUTH_SECRET`
- Protect API keys (never commit to Git)
- Update `NEXTAUTH_URL` to your production domain

### Database

- Use managed PostgreSQL (AWS RDS, Supabase, etc.)
- Enable SSL connections
- Regular backups

### Caching

- Redis should be configured with persistence
- Consider Redis cluster for high availability

### Vector Search

- For large datasets, Qdrant is more efficient than cosine similarity in SQL
- Consider indexing strategies

### Scaling

- Next.js can be deployed to Vercel, AWS, or any Node.js host
- FastAPI can run on AWS Lambda, Google Cloud Run, or traditional servers
- Use a CDN for static assets

---

## 🔐 Security Features

1. **Authentication**: GitHub OAuth via NextAuth
2. **Authorization**: Server-side session checking for protected routes
3. **Input Validation**: Pydantic models in FastAPI, Prisma schema validation
4. **SQL Injection Protection**: Prisma ORM parameterizes queries
5. **Environment Variables**: Sensitive data not hardcoded
6. **CORS**: Configured to allow only trusted origins

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot connect to database"
**Solution**: Make sure Docker is running and PostgreSQL container is up
```bash
docker-compose ps
docker-compose up db
```

### Issue: "Module not found" errors
**Solution**: Rebuild dependencies
```bash
npm install
npx prisma generate
```

### Issue: "Embeddings not generated"
**Solution**: Run the embedding script manually
```bash
npm run generate-embeddings
```

### Issue: "GitHub OAuth not working"
**Solution**: 
- Check `GITHUB_ID` and `GITHUB_SECRET` in `.env`
- Verify callback URL in GitHub app settings: `http://localhost:3000/api/auth/callback/github`

---

## 📚 Learning Resources

If you want to understand the technologies better:

- **Next.js**: https://nextjs.org/docs
- **React**: https://react.dev/learn
- **Prisma**: https://www.prisma.io/docs
- **FastAPI**: https://fastapi.tiangolo.com/
- **Docker**: https://docs.docker.com/get-started/
- **Embeddings**: https://www.pinecone.io/learn/embeddings/
- **RAG**: https://www.pinecone.io/learn/retrieval-augmented-generation/

---

## 🎓 For Complete Beginners

### What happens when you create a snippet?

1. You type code in a form and click "Submit"
2. Your browser sends data to the Next.js server
3. Next.js checks if you're logged in (using your session cookie)
4. Next.js asks PostgreSQL to save the snippet
5. PostgreSQL stores it in a table (like an Excel sheet)
6. A background job later converts your code into numbers (embeddings)
7. These numbers are stored so we can find similar code later

### What happens when you search for related snippets?

1. You click on a snippet to view it
2. The app looks up the snippet's "embedding" (list of 384 numbers)
3. It compares these numbers with all other snippets' numbers
4. Math magic (cosine similarity) finds which snippets have similar numbers
5. The top 3 most similar snippets are shown to you
6. You can click on them to see similar code!

### What happens when you ask about code?

1. You type a question like "What does this do?"
2. Your question + the code is sent to Google's AI
3. The AI reads the code and your question
4. It generates a human-friendly explanation
5. The explanation appears on your screen
6. It's like having a coding teacher available 24/7!

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Commit: `git commit -m 'Add amazing feature'`
5. Push: `git push origin feature/amazing-feature`
6. Open a Pull Request

---

## 📄 License

This project is for educational purposes. Feel free to use and modify as needed.

---

## 💡 Future Enhancements

Potential features to add:
- [ ] Syntax highlighting in snippet list
- [ ] Code diff comparison
- [ ] Collaborative editing
- [ ] More OAuth providers (Google, Twitter)
- [ ] Export snippets to GitHub Gist
- [ ] Snippet versioning history
- [ ] Advanced search with filters
- [ ] Code execution sandbox
- [ ] Mobile app

---

## ❓ Still Confused?

If something is unclear:
1. Check the code comments in each file
2. Read the technology's official documentation
3. Ask in the project's discussion forum
4. Search for tutorials on YouTube

Remember: Every expert was once a beginner. Take it step by step!

---

**Happy Coding! 🚀**

<div align="center">

# ✉️ ReplyCraft AI — Intelligent Email Reply Assistant

### Web App • Spring Boot API • Gemini AI • Gmail Chrome Extension

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&pause=1000&center=true&vCenter=true&width=1000&lines=Turn+Incoming+Emails+into+Thoughtful+Replies;Choose+a+Tone.+Generate+with+Gemini.+Reply+Faster.;React+%2B+Spring+Boot+%2B+Gemini+2.5+Flash;AI+Replies+Directly+Inside+Gmail" alt="Typing SVG" />

<br/>

<img src="https://img.shields.io/badge/Java-17-orange?logo=openjdk" />
<img src="https://img.shields.io/badge/Spring_Boot-3.5.7-6DB33F?logo=springboot&logoColor=white" />
<img src="https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/Material_UI-7.3-007FFF?logo=mui&logoColor=white" />
<img src="https://img.shields.io/badge/Gemini-2.5_Flash-8E75B2?logo=googlegemini&logoColor=white" />
<img src="https://img.shields.io/badge/Chrome_Extension-Manifest_V3-4285F4?logo=googlechrome&logoColor=white" />
<img src="https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite&logoColor=white" />
<img src="https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker&logoColor=white" />

<br/><br/>

<a href="https://github.com/ashrithBalaji456/email-reply-backend">Backend</a>
•
<a href="https://github.com/ashrithBalaji456/email-reply-frontend">Frontend</a>
•
<a href="https://github.com/ashrithBalaji456/Email-Google-Extention">Gmail Extension</a>

</div>

---

## 🌟 Project Overview

**ReplyCraft AI** is a full-stack AI email reply assistant built around one shared Spring Boot AI backend and two user experiences:

1. a standalone React web application for pasting an email, choosing a tone, and generating a reply;
2. a Manifest V3 Chrome extension that integrates directly into Gmail, extracts the current email content, lets the user choose a tone, calls the same backend API, and inserts the generated reply into Gmail's compose box.

The core workflow is:

> **Read Email → Extract Content → Choose Tone → Call Spring Boot API → Build Gemini Prompt → Generate Reply → Return Plain Text → Display or Insert Reply**

The project demonstrates AI API integration, frontend/backend separation, browser-extension DOM integration, reactive HTTP communication, deployment-aware routing, and one reusable backend serving multiple clients.

---

## 🎯 Problem Statement

Writing email replies repeatedly takes time, especially when the response needs the right tone. ReplyCraft AI reduces that friction by generating context-aware drafts while keeping the user in control of the final message.

The system supports tone-aware generation such as:

- Formal
- Friendly
- Professional
- Polite
- Casual in the web application

The Gmail extension currently exposes **formal, friendly, professional, and polite** tone options.

---

## ✨ Core Features

### 🤖 AI Reply Generation

- Accepts original email content.
- Accepts a preferred reply tone.
- Sends a structured prompt to Gemini.
- Uses Gemini 2.5 Flash through the backend.
- Returns generated reply text to the caller.

### 🌐 Standalone React Experience

- Paste or type incoming email content.
- Choose a reply tone.
- Generate an AI-assisted response.
- Display loading and error states.
- Responsive Material UI interface.
- Light/dark visual treatment.
- Production API proxying through Vercel rewrites.

### 📬 Gmail Extension Integration

- Runs as a Gmail content script.
- Detects dynamically created compose windows.
- Injects an **✨ AI Reply** button.
- Injects a tone selector beside the button.
- Extracts email text from Gmail's rendered DOM.
- Calls the deployed Spring Boot backend.
- Inserts the generated response into the Gmail compose editor.
- Uses `MutationObserver` to handle Gmail's dynamic single-page interface.
- Prevents duplicate AI buttons.

### ⚙️ Shared Backend

- One REST endpoint can serve both the React frontend and Gmail extension.
- Spring MVC exposes the API.
- Spring WebFlux/WebClient capability handles outbound AI calls.
- Gemini credentials are externalized through environment configuration.
- CORS configuration supports deployed client origins.
- Docker support enables containerized backend deployment.

---

## 🧰 Technology Stack

| Layer | Technology |
|---|---|
| Backend Language | Java 17 |
| Backend Framework | Spring Boot 3.5.7 |
| REST API | Spring Web |
| External AI HTTP Client | Spring WebFlux / WebClient |
| AI Model | Gemini 2.5 Flash |
| Backend Utility | Lombok |
| Build Tool | Maven |
| Frontend | React 19.2 |
| UI Library | Material UI 7.3 |
| Styling | Emotion |
| HTTP Client | Axios |
| Frontend Build Tool | Vite 7.2 |
| Browser Integration | Chrome Extension Manifest V3 |
| Gmail Integration | Content Script + DOM APIs |
| Dynamic UI Detection | MutationObserver |
| Deployment | Render + Vercel |
| Containerization | Docker |

---

## 🏗️ Complete System Architecture

```mermaid
flowchart LR
    subgraph Clients
        WEB[React Web App]
        EXT[Gmail Chrome Extension]
    end

    WEB -->|POST /api/email/generate| API[Spring Boot REST API]
    EXT -->|POST /api/email/generate| API

    API --> CTRL[Email Generator Controller]
    CTRL --> SERVICE[Email Generator Service]
    SERVICE --> PROMPT[Prompt Builder]
    PROMPT --> CLIENT[WebClient]
    CLIENT --> GEMINI[Gemini 2.5 Flash API]
    GEMINI --> CLIENT
    CLIENT --> PARSER[Response Extraction]
    PARSER --> SERVICE
    SERVICE --> CTRL
    CTRL -->|Generated Reply Text| WEB
    CTRL -->|Generated Reply Text| EXT

    EXT --> GMAIL[Gmail Compose Box]
```

---

## 🔄 Complete End-to-End Workflow

```mermaid
flowchart TD
    A[User Receives Email] --> B{Choose Client}

    B -->|Web App| C[Paste Email Content]
    B -->|Gmail Extension| D[Open Gmail Reply/Compose]
    D --> E[MutationObserver Detects Compose UI]
    E --> F[Inject Tone Selector + AI Reply Button]
    F --> G[Extract Current Email Text]

    C --> H[Select Tone]
    G --> H

    H --> I[Create JSON Request]
    I --> J[POST /api/email/generate]
    J --> K[Spring Boot Controller]
    K --> L[Email Generation Service]
    L --> M[Build Tone-Aware Prompt]
    M --> N[WebClient Calls Gemini API]
    N --> O[Gemini 2.5 Flash Generates Reply]
    O --> P[Backend Extracts Reply Text]
    P --> Q{Request Source}

    Q -->|Web App| R[Render Reply Card]
    Q -->|Gmail Extension| S[Insert Reply into Compose Box]

    R --> T[User Reviews and Copies Reply]
    S --> U[User Reviews and Sends Email]
```

---

## 🌐 Web Application Workflow

```mermaid
sequenceDiagram
    actor User
    participant React as React Web App
    participant API as Spring Boot API
    participant Gemini as Gemini API

    User->>React: Paste incoming email
    User->>React: Select tone
    User->>React: Click Generate
    React->>React: Set loading state
    React->>API: POST /api/email/generate
    API->>Gemini: Prompt + email context + tone
    Gemini-->>API: Generated response
    API-->>React: Reply text
    React->>React: Render reply card
    React-->>User: Review generated reply
```

The production frontend uses a relative `/api/email/generate` path and a Vercel rewrite to forward requests to the deployed backend. This keeps browser-facing production requests under the frontend origin while development can call the backend directly.

---

## 📬 Gmail Extension Workflow

```mermaid
sequenceDiagram
    actor User
    participant Gmail
    participant Script as Extension Content Script
    participant API as Spring Boot Backend
    participant Gemini as Gemini API

    User->>Gmail: Open email and reply composer
    Gmail-->>Script: DOM changes
    Script->>Script: MutationObserver detects compose UI
    Script->>Gmail: Inject tone dropdown
    Script->>Gmail: Inject AI Reply button

    User->>Script: Select tone
    User->>Script: Click AI Reply
    Script->>Gmail: Extract email content
    Script->>API: POST content + tone
    API->>Gemini: Generate tone-aware reply
    Gemini-->>API: AI response
    API-->>Script: Reply text
    Script->>Gmail: Focus compose editor
    Script->>Gmail: Insert generated reply
    Gmail-->>User: Editable AI-generated draft
```

---

## 🧩 How the Gmail Extension Works

### 1. Content Script Injection

The Manifest V3 extension runs `content.js` and `content.css` on Gmail pages.

```text
Gmail Page
    ↓
Manifest V3 matches mail.google.com
    ↓
content.js runs at document_end
    ↓
MutationObserver watches Gmail DOM
```

### 2. Compose Window Detection

Gmail is a dynamic single-page application, so the extension cannot rely only on page load. It observes added DOM nodes and detects compose-related elements.

```mermaid
flowchart LR
    DOM[Gmail DOM] --> OBS[MutationObserver]
    OBS --> CHECK{Compose UI Added?}
    CHECK -- No --> OBS
    CHECK -- Yes --> WAIT[Short Delay]
    WAIT --> INJECT[Inject Controls]
```

### 3. Email Content Extraction

The extension tries several Gmail selectors and returns meaningful text when found. This fallback approach helps handle different Gmail thread/body structures.

### 4. AI Control Injection

The extension adds:

```text
[ Tone: Professional ▼ ]  [ ✨ AI Reply ]
```

It also checks for an existing `.ai-reply-button` before injection to avoid duplicate controls.

### 5. Reply Insertion

After receiving plain text from the backend, the extension:

- finds Gmail's editable message body,
- focuses the compose box,
- converts newline characters to `<br>`,
- inserts the generated reply,
- leaves the result editable before sending.

---

## 🧠 Backend AI Workflow

```mermaid
flowchart TD
    A[EmailRequest] --> B[Validate Content and Tone]
    B --> C[Build Prompt]
    C --> D[Create Gemini Request Payload]
    D --> E[WebClient POST]
    E --> F[Gemini 2.5 Flash]
    F --> G[Gemini JSON Response]
    G --> H[Extract Generated Text]
    H --> I[Return Reply as Plain Text]
```

The backend is responsible for keeping the Gemini API key away from browser clients. Neither the React app nor the Chrome extension should contain the provider secret.

---

## 📡 API Contract

### Generate Reply

```http
POST /api/email/generate
Content-Type: application/json
```

Request:

```json
{
  "content": "Hi, thank you for applying. We would like to schedule an interview next week...",
  "tone": "professional"
}
```

Response:

```text
Dear Hiring Team,

Thank you for the opportunity. I would be happy to attend the interview next week...
```

The same endpoint is consumed by both the standalone web app and Gmail extension.

---

## 🎭 Tone Processing

```mermaid
flowchart LR
    EMAIL[Original Email] --> PROMPT[Prompt Builder]
    TONE[Selected Tone] --> PROMPT

    PROMPT --> AI[Gemini]

    AI --> FORMAL[Formal Reply]
    AI --> FRIENDLY[Friendly Reply]
    AI --> PROFESSIONAL[Professional Reply]
    AI --> POLITE[Polite Reply]
    AI --> CASUAL[Casual Reply]
```

A good prompt should preserve the original email context while instructing the model to produce only the reply content in the requested tone.

---

## 🧱 Backend Architecture

```text
email-reply-backend/
│
├── src/main/java/
│   └── .../
│       ├── controller/       # REST endpoint
│       ├── service/          # AI generation workflow
│       └── model/            # Request model
│
├── src/main/resources/
│   └── application.properties
│
├── Dockerfile
├── docker-compose.yml
├── pom.xml
└── mvnw / mvnw.cmd
```

Logical request path:

```text
HTTP Request
    ↓
EmailGeneratorController
    ↓
EmailGeneratorService
    ↓
Prompt Construction
    ↓
WebClient
    ↓
Gemini API
    ↓
Response Parsing
    ↓
Generated Reply
```

---

## 🎨 Frontend Architecture

```text
email-reply-frontend/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── ...
│
├── package.json
├── vite.config.*
├── vercel.json
└── index.html
```

Frontend responsibilities:

- collect email content,
- manage selected tone,
- show loading state,
- call the backend,
- render generated reply,
- show controlled errors,
- provide responsive Material UI presentation.

---

## 🧩 Chrome Extension Architecture

```text
Email-Google-Extention/
│
├── manifest.json
├── content.js
├── content.css
└── icons/
```

| File | Responsibility |
|---|---|
| `manifest.json` | Extension metadata, permissions, host access and content-script registration |
| `content.js` | Gmail DOM detection, content extraction, API call and reply insertion |
| `content.css` | Styling for injected controls |
| `icons/` | Extension visual assets |

The manifest requests `activeTab` and `storage` permissions and grants host access to Gmail plus the deployed backend.

---

## 🔐 Security Model

```mermaid
flowchart LR
    BROWSER[Browser Client] --> API[Spring Boot Backend]
    API -->|Server-side API Key| GEMINI[Gemini API]

    BROWSER -. Never receives Gemini key .-> GEMINI
```

Security practices:

- Keep Gemini credentials only in backend environment variables.
- Never place AI API keys in React source code.
- Never place AI API keys in extension source code.
- Restrict CORS to required origins.
- Restrict extension `host_permissions` to required hosts.
- Validate request length and tone values.
- Add API rate limiting before public-scale use.
- Use HTTPS for deployed traffic.
- Avoid logging complete sensitive email content in production.
- Treat email text as potentially sensitive user data.
- Do not persist email content unless the product explicitly requires it and users understand the retention policy.

---

## 🚀 Local Development Setup

### Prerequisites

Install:

- Java 17+
- Maven 3.9+
- Node.js 20+
- npm
- Google Chrome or Chromium-based browser
- Git
- Gemini API credentials

---

### 1. Clone the Backend

```bash
git clone https://github.com/ashrithBalaji456/email-reply-backend.git
cd email-reply-backend
```

### 2. Configure Gemini

Set the environment variable expected by the backend configuration.

PowerShell example:

```powershell
$env:Gemini-Api-Key="your_gemini_api_key"
```

Linux/macOS example:

```bash
export Gemini-Api-Key="your_gemini_api_key"
```

> If your shell or deployment platform handles hyphenated environment-variable names poorly, rename the property placeholder to a conventional name such as `GEMINI_API_KEY` in both configuration and deployment settings.

### 3. Run the Backend

```bash
./mvnw spring-boot:run
```

Windows:

```powershell
mvnw.cmd spring-boot:run
```

---

### 4. Clone the Frontend

```bash
git clone https://github.com/ashrithBalaji456/email-reply-frontend.git
cd email-reply-frontend
npm install
npm run dev
```

Open the URL printed by Vite.

---

### 5. Load the Gmail Extension Locally

```bash
git clone https://github.com/ashrithBalaji456/Email-Google-Extention.git
```

Then:

1. Open Chrome.
2. Navigate to `chrome://extensions`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the `Email-Google-Extention` project folder.
6. Open Gmail.
7. Open an email and a reply composer.
8. Select a tone.
9. Click **✨ AI Reply**.

> The current extension manifest and content script point to the deployed backend. For local backend testing, update the extension host permission and fetch endpoint to your local backend URL, then reload the extension.

---

## 🐳 Backend Container Flow

```mermaid
flowchart LR
    SRC[Spring Boot Source] --> MVN[Maven Build]
    MVN --> JAR[Executable JAR]
    JAR --> IMAGE[Docker Image]
    IMAGE --> CONTAINER[Backend Container]
    CONTAINER --> API[Email Generation API]
```

Typical workflow:

```bash
docker build -t email-reply-backend .
docker run -e Gemini-Api-Key=your_key -p 8080:8080 email-reply-backend
```

If the repository's Docker Compose configuration is used, keep secrets outside committed YAML and inject them through environment variables or a local ignored `.env` file.

---

## 🌍 Deployment Architecture

```mermaid
flowchart LR
    USER[User] --> VERCEL[Vercel React App]
    VERCEL -->|Rewrite /api/*| RENDER[Render Spring Boot API]

    GMAIL[Gmail + Chrome Extension] -->|Direct API Request| RENDER

    RENDER --> GEMINI[Gemini 2.5 Flash API]
```

The project uses two production access patterns:

- **Web app:** production requests use a relative API path and Vercel rewrite.
- **Extension:** the content script directly calls the deployed backend URL permitted by the extension manifest.

---

## ⚠️ Error Handling Flow

```mermaid
flowchart TD
    A[Generate Reply] --> B{Email Content Found?}
    B -- No --> C[Show Extraction Warning]
    B -- Yes --> D[Call Backend]

    D --> E{HTTP Success?}
    E -- No --> F[Show Generation Error]
    E -- Yes --> G[Read Reply Text]

    G --> H{Compose Box Found?}
    H -- No --> I[Show Gmail Compose Error]
    H -- Yes --> J[Insert Reply]

    F --> K[Restore AI Button State]
    I --> K
    J --> K
```

Important failure cases:

- empty email content,
- Gmail selector changes,
- compose editor not found,
- backend cold start,
- Gemini quota or rate limit,
- invalid API key,
- network timeout,
- CORS rejection,
- malformed provider response.

---

## 🧪 End-to-End Testing Checklist

1. Start the backend with a valid Gemini credential.
2. Send a direct POST request to `/api/email/generate`.
3. Verify the backend returns reply text.
4. Start the React frontend.
5. Paste an email and select each tone.
6. Verify loading and error states.
7. Verify the production rewrite path separately.
8. Load the extension unpacked.
9. Open Gmail and confirm controls are injected only once.
10. Test each extension tone.
11. Verify the correct email content is extracted.
12. Verify generated text appears in the compose editor.
13. Open and close multiple compose windows.
14. Test backend unavailability.
15. Test Gemini quota/provider failure.
16. Verify no provider secret appears in frontend or extension bundles.

---

## 🧪 Recommended Testing Strategy

### Backend

- controller integration tests,
- service unit tests,
- prompt construction tests,
- mocked Gemini API tests,
- timeout tests,
- malformed Gemini response tests,
- CORS tests.

### Frontend

- form interaction tests,
- tone selection tests,
- loading state tests,
- successful reply rendering,
- API error rendering.

### Extension

- Gmail toolbar detection tests,
- duplicate-button prevention tests,
- email extraction fallback tests,
- compose-box insertion tests,
- network failure handling,
- DOM-change resilience tests.

---

## 📈 Production Improvements

```mermaid
flowchart LR
    CLIENTS[Web + Extension] --> LIMIT[Rate Limiter]
    LIMIT --> API[Spring Boot API]
    API --> CACHE[Optional Cache]
    API --> GEMINI[Gemini]
    API --> METRICS[Metrics]
    API --> LOGS[Structured Logs]
```

Recommended next steps:

- [ ] Add Spring Validation for request DTOs
- [ ] Add global exception handling
- [ ] Add Resilience4j timeout, retry and circuit breaker
- [ ] Add API rate limiting
- [ ] Add request size limits
- [ ] Add Actuator health endpoints
- [ ] Add structured logging without full email bodies
- [ ] Add OpenAPI/Swagger documentation
- [ ] Add backend unit and integration tests
- [ ] Add extension options page for backend configuration
- [ ] Add regenerate action
- [ ] Add reply-length selection
- [ ] Add language selection
- [ ] Add custom tone instructions
- [ ] Add streaming reply generation
- [ ] Replace brittle Gmail selectors with a more maintainable adapter strategy
- [ ] Add CI/CD workflows
- [ ] Add Chrome Web Store packaging workflow

---

## 🧠 Engineering Concepts Demonstrated

- Full-stack application architecture
- REST API design
- Generative AI integration
- Prompt engineering
- External API communication
- Spring WebClient usage
- Shared backend for multiple clients
- React state management
- Material UI component design
- Deployment proxy/rewrite pattern
- Chrome Extension Manifest V3
- Content scripts
- DOM traversal and extraction
- MutationObserver
- Dynamic UI injection
- Async Fetch API
- CORS and host permissions
- Environment-based secret management
- Dockerized backend deployment
- Error handling across client, server and AI-provider boundaries

---

## 📂 Repositories

| Component | Repository |
|---|---|
| ⚙️ Backend API | [email-reply-backend](https://github.com/ashrithBalaji456/email-reply-backend) |
| 🎨 React Frontend | [email-reply-frontend](https://github.com/ashrithBalaji456/email-reply-frontend) |
| 🧩 Gmail Extension | [Email-Google-Extention](https://github.com/ashrithBalaji456/Email-Google-Extention) |

---

## 👨‍💻 Author

**Gudla Ashrith Balaji**

Java Backend Developer focused on Spring Boot, REST APIs, Microservices, AI integrations, React, and browser-extension development.

- LinkedIn: https://www.linkedin.com/in/ashrith-balaji-gudla-5768302a8/
- GitHub: https://github.com/ashrithBalaji456

---

## ⭐ Support

If this project helps you learn AI integration, Spring Boot, React, or Chrome extension development, consider starring the repositories.

<div align="center">

### Built with ☕ Java • 🌱 Spring Boot • ⚛️ React • 🎨 Material UI • ✨ Gemini • 🧩 Chrome Extension APIs

**Read less. Think clearly. Reply better.**

</div>

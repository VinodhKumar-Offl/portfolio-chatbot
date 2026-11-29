# Vinodh Kumar Portfolio

A personal portfolio for Vinodh Kumar R, an AWS-focused Cloud and AI Engineer currently working as an Associate Advanced Services Engineer at Oracle after Deloitte Cyber - Enterprise Security experience. The site highlights Oracle SQL fine-tuning and telemetry analytics, Deloitte AWS data engineering and Bedrock RAG work, additional OCI validation, projects, certifications, awards, and teaching. The current site assistant uses Gemini through LangChain.

## Highlights

- Next.js App Router portfolio with Framer Motion page reveals, hover states, timeline motion, and an enhanced profile hero.
- Resume download served from `frontend/public/VinodhKumar_Resume.pdf`.
- Project showcase for the AI portfolio chatbot, trash classification, drowsiness detection, and face recognition.
- Instructor and mentorship section covering guest lectures, Zoho preparation, alumni guidance, hackathon jury work, tutoring, and Udemy learning direction.
- Certifications and interactive badge gallery covering AWS, Google Cloud, Azure, Prisma Cloud, Snyk, IBM, and HackerRank credentials.
- Contact form with validation and Google Apps Script submission.
- Express backend endpoint that connects the chatbot UI to Gemini through LangChain using resume and profile context.

## Tech Stack

**Frontend:** Next.js 16, React 19, Tailwind CSS, Framer Motion, React Icons
**Backend:** Node.js, Express, LangChain, Gemini
**Cloud & Security:** AWS, GCP, Azure, OCI, Prisma Cloud, Snyk, Qualys, Security Lake, OCSF
**AI & Data:** Qwen3, LoRA/PEFT, GGUF, Amazon Bedrock, OpenSearch, RAG, AWS Glue, Athena, TensorFlow, Keras
**Tools:** Terraform, Lambda, EventBridge, Git, GitHub, Jira, Postman, Figma

## Project Structure

```text
portfolio-chatbot/
├── backend/              # Express API for chatbot requests
├── frontend/             # React portfolio application
│   ├── public/           # Media, resume, icons
│   └── src/
│       ├── app/          # Next.js layout, metadata, home route
│       ├── sections/     # Portfolio sections
│       └── components/   # Navigation, chatbot, shared UI
└── README.md
```

## Getting Started

Install and run the frontend:

```bash
cd frontend
npm install
npm run dev
```

Run the chatbot backend in a second terminal:

```bash
cd backend
npm install
npm start
```

The frontend runs at `http://localhost:3000` and the backend defaults to `http://localhost:5001`. Check the backend at `http://localhost:5001/health`.

## Backend Environment

Create `backend/.env` for the chatbot service:

```env
GOOGLE_API_KEY=your_google_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=5001
```

The backend loads the current resume and canonical profile knowledge base, then sends questions and context to Gemini. An earlier portfolio chatbot used AWS Lex and Amazon Bedrock; the enterprise Bedrock RAG work described in the portfolio is separate Deloitte experience.

### Render backend and Netlify frontend

Create a Render Node web service from the repository root (leave Root Directory blank). Set Build Command to `cd backend && npm ci --legacy-peer-deps` and Start Command to `cd backend && npm start`. The backend lockfile requires `--legacy-peer-deps` with npm 11 because of a LangChain peer dependency conflict. Add `GOOGLE_API_KEY` as a secret environment variable and set `GEMINI_MODEL` to the Gemini model available to that key. Render supplies `PORT` automatically. The service health endpoint is `/health`.

The frontend proxies `/api/chatbot` through Next.js. Development defaults to `http://127.0.0.1:5001/api/chatbot`; production defaults to the existing Render endpoint. Set `CHATBOT_API_URL` in `frontend/.env.local` or your hosting environment to override it. This server-only setting is read at build time; rebuild when changing it. The browser never needs the Gemini API key.

Deploy the frontend as a **Next.js app** (Node 20.9 or newer), with base directory `frontend`, build command `npm run build`, and publish directory `.next` on Netlify with its Next.js adapter. Remove any old `/* → /index.html` SPA redirect and `build` publish directory. The Express backend remains a separate Render service. For a generic Node host, run `npm run build` then `npm start`.

## Build

```bash
cd frontend
npm run build
```

The production output is generated in `frontend/.next`. Run `npm start` to serve it locally after building. Development uses `npm run dev`.

## Browser checks

```bash
cd frontend
npx playwright install chromium
npm test
```

Checks cover desktop and mobile layouts, theme persistence, keyboard navigation, resume delivery, contact validation, reduced motion, and chatbot rendering with a mocked response. The mocked test does not validate Gemini availability.

## Motion and accessibility

The hero visualizes an AI core connected to AWS cloud, data pipelines, RAG context, security, and automation. Five perspectives and a system-map toggle explore this conceptual network. Moving packets indicate conceptual data flow, not live traffic. Rendering pauses offscreen or in background tabs; reduced motion removes animated travel, and an SVG network provides a WebGL fallback.

The page uses an approach accordion, employer timeline with complete contributions, filterable project showcase, category-based skills explorer, teaching session gallery, credential wall with accessible image dialogs, education ledger, recognition gallery, and contact form. All original career and project data is retained. Light and dark themes apply throughout. Teaching videos play only when the visitor starts them. Browser checks cover these controls on desktop and mobile in both themes.

## Portfolio Focus

Vinodh's portfolio emphasizes AWS Security Lake, Glue, Lambda, Athena, and Bedrock work, alongside Oracle SQL fine-tuning, telemetry analytics, and additional OCI validation. The downloadable resume is `frontend/public/VinodhKumar_Resume.pdf`.

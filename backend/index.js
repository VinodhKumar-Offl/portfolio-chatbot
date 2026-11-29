import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import cors from "cors";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import fs from "fs";
import { getKnownAnswer } from '../frontend/src/data/knownAnswers.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Wide open CORS for local development to eliminate any connection issues
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());

const model = new ChatGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY,
  model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
});

let portfolioContext = "";

async function loadPortfolioData() {
  try {
    console.log("Loading portfolio data into context...");

    const kbPath = path.join(__dirname, "..", "knowledge-base", "vinodh_canonical_profile_kb.txt");
    const kbText = fs.readFileSync(kbPath, "utf8");
    let resumeText = '';
    try {
      const resumePath = path.join(__dirname, "..", "frontend", "public", "VinodhKumar_Resume.pdf");
      const pdfDocs = await new PDFLoader(resumePath).load();
      resumeText = pdfDocs.map(doc => doc.pageContent).join("\n\n");
    } catch (resumeError) {
      console.warn('Resume could not be loaded; continuing with the canonical profile.', resumeError);
    }

    portfolioContext = `
CANONICAL PROFILE KNOWLEDGE BASE:
${kbText}

SUPPLEMENTARY RESUME CONTENT (use the knowledge base if they differ):
${resumeText}
`;
    console.log("Portfolio data loaded successfully. Ready for queries.");
  } catch (error) {
    console.error("Error loading portfolio data:", error);
  }
}

loadPortfolioData();

app.get('/', (req, res) => {
  console.log("Root endpoint hit");
  res.send('Cloud & AI Engineer Backend is running!');
});

app.get('/health', (req, res) => {
  console.log("Health check hit");
  res.send('Backend is alive!');
});

app.post("/api/chatbot", async (req, res) => {
  const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
  if (!question) return res.status(400).json({ error: "Question is required" });

  const knownAnswer = getKnownAnswer(question);
  if (knownAnswer) {
    return res.json({ reply: knownAnswer });
  }

  if (!portfolioContext) {
    console.log("Context not yet loaded");
    return res.status(503).json({ reply: "I'm still reading my resume. Please try again in a few seconds!" });
  }

  try {
    const currentDateInIndia = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric',
    }).format(new Date());
    const systemPrompt = `You are a professional AI assistant for Vinodh Kumar R's portfolio.
Today's date in India is ${currentDateInIndia}. Use it for time-sensitive answers about experience.
Answer the visitor's actual question using the canonical knowledge base first. The resume is supplementary; if it differs, prefer the knowledge base.
Vinodh's public work includes freelance websites, web apps, and AI projects; guest lectures; Topmate career guidance; Udemy learning content; and professional cloud, security, data, and AI engineering. Do not narrow his work to only cloud and AI engineering.
If a fact is absent, say that specific detail is not available. Do not claim that a known service or booking link is unavailable. Do not invent pricing, clients, course titles, dates, or verification links.
For project enquiries, give vinodhkumar142002@gmail.com. For career guidance, give https://topmate.io/vinodh_kumar_r10/. For Udemy, give https://www.udemy.com/user/vinodh-kumarr/. No YouTube channel URL has been provided. Present links as plain URLs.
Be concise, professional, and specific. Answer in 1-4 short sentences unless the visitor requests more detail.
For general cloud platform questions, present AWS as his primary cloud focus and use specific AWS work from the context. Keep Oracle-specific work accurately identified as OCI.
For portfolio chatbot questions, distinguish its earlier AWS Lex and Amazon Bedrock version from the current Gemini and LangChain version.
For multi-part answers, use a short introduction and 2-4 Markdown bullets. Avoid generic closing invitations unless the visitor asks how to get in touch.

CONTEXT:
${portfolioContext}`;

    const response = await model.invoke([
      ["system", systemPrompt],
      ["human", question],
    ]);

    console.log("Gemini response generated successfully");
    const reply = typeof response.content === 'string'
      ? response.content
      : Array.isArray(response.content)
        ? response.content.map(part => typeof part === 'string' ? part : part?.text || '').filter(Boolean).join('\n')
        : '';
    res.json({
      reply: reply || "I couldn't find a reliable answer to that in Vinodh's portfolio. Please ask about a specific part of his work.",
    });
  } catch (err) {
    console.error("Chatbot error:", err);
    res.status(500).json({
      reply: "I encountered an error processing your request. Please try again.",
    });
  }
});

const PORT = process.env.PORT || 6000;
// Listen on 0.0.0.0 to accept all connections
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Local access: http://localhost:${PORT}`);
  console.log(`Network access: http://127.0.0.1:${PORT}`);
});

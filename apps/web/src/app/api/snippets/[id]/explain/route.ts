// apps/web/src/app/api/snippets/[id]/explain/route.ts

import { NextResponse } from 'next/server';
import { prisma } from '@codestash/db';
// Import the new, unified Google Gen AI client (Correct)
import { GoogleGenAI } from '@google/genai'; 

// Initialize the client (picks up GOOGLE_API_KEY from environment)
const genAI = new GoogleGenAI({});

// The stable, fast, and cost-effective model for explanations (Correct)
const MODEL_NAME = "gemini-2.5-flash"; 

/**
 * Prompt Template: Structures the instruction and context for the LLM.
 * This is the core of Prompt Engineering.
 */
function createExplanationPrompt(code: string, language: string, question: string): string {
  return `
    You are an expert code assistant. Your task is to explain a piece of code.
    Your response must be written entirely in Markdown format.

    --- CONTEXT CODE START (Written in ${language}) ---
    ${code}
    --- CONTEXT CODE END ---

    The user's specific question is: "${question}"

    Explain the code in a clear, concise way, ensuring you directly address the user's question
    and use the provided code as your sole context.
  `;
}

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { question } = await request.json();
    if (!question) {
      return new NextResponse('Question is required', { status: 400 });
    }

    // 1. RETRIEVAL (RAG Step 1): Get the relevant snippet context from our database.
    const snippet = await prisma.snippet.findUnique({
      where: { id: params.id },
      // Select is used for data minimization/security (only retrieve what's needed)
      select: { code: true, language: true, title: true } 
    });

    if (!snippet) {
      return new NextResponse('Snippet not found', { status: 404 });
    }

    // 2. PROMPT CREATION (RAG Step 2): Create the final prompt using the template.
    const prompt = createExplanationPrompt(snippet.code, snippet.language, question);

    // 3. LLM CALL (RAG Step 3): Send the request using the client.models service (Correct)
    const response = await genAI.models.generateContent({
      model: MODEL_NAME, 
      contents: [{ role: "user", parts: [{ text: prompt }] }]
      // No 'config' needed, keeping it simple as per best practices.
    });

    // 4. GENERATION (RAG Step 4): Extract the text response.
    const explanation = response.text;

    return NextResponse.json({ explanation });
  } catch (error) {
    console.error('Error generating explanation:', error);
    // Return a generic 500 to the client for security
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
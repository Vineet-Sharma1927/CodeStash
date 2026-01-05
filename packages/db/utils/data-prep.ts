// packages/db/utils/data-prep.ts

import * as crypto from 'crypto';

// Simple regex to remove common PII: basic emails and phone numbers (simulated)
const PII_REGEX = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b|\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/g;

/**
 * Prepares a code snippet for embedding by cleaning and chunking the text.
 */
export function prepareTextForEmbedding(
  title: string,
  code: string,
  language: string,
  maxLength: number = 800
): string[] {
  // 1. Text Cleaning & PII Removal
  // Note: True PII removal requires specialized libraries/APIs.
  let cleanedCode = code.replace(PII_REGEX, '<PII_REDACTED>');

  // 2. Simple Comment Removal (language-specific regex is better, but this is simple)
  if (language === 'javascript' || language === 'typescript') {
    // Remove single-line comments // and multi-line comments /* */
    cleanedCode = cleanedCode.replace(/\/\/.*/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
  }

  // 3. Combine and Normalize (The text the model sees)
  const fullText = `Title: ${title}. Language: ${language}. Code: ${cleanedCode}`;

  // 4. Simple Chunking (Fixed-size, no overlap - enough for our demo)
  const chunks: string[] = [];
  for (let i = 0; i < fullText.length; i += maxLength) {
    chunks.push(fullText.substring(i, i + maxLength).trim());
  }

  return chunks;
}
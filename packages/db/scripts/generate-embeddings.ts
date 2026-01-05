// packages/db/scripts/generate-embeddings.ts

import { PrismaClient } from '@prisma/client';
import { pipeline, env } from '@xenova/transformers';
import { prepareTextForEmbedding } from '../utils/data-prep';

// Skip local model check
env.allowLocalModels = false;

const prisma = new PrismaClient();

// Create an async function to contain our top-level await logic
async function main() {
  console.log('Loading embedding model...');
  // Now this await is inside an async function, which is allowed
  const extractor = await pipeline(
    'feature-extraction',
    'Xenova/all-MiniLM-L6-v2'
  );
  console.log('Model loaded.');

  console.log('Fetching snippets without embeddings...');
  const snippets = await prisma.snippet.findMany({
    where: { embedding: null },
  });

  if (snippets.length === 0) {
    console.log('All snippets are already embedded. Exiting.');
    return;
  }

  console.log(`Found ${snippets.length} snippets to embed.`);

  for (const snippet of snippets) {
    console.log(`Embedding snippet: "${snippet.title}" (ID: ${snippet.id})`);

    const textChunks = prepareTextForEmbedding(
      snippet.title,
      snippet.code,
      snippet.language
    );

    // Since we expect small code snippets, we will just embed the first chunk
    // and assume it covers the full content for the demo.
    const textToEmbed = textChunks[0];



    const output = await extractor(textToEmbed, {
      pooling: 'mean',
      normalize: true,
    });

    const embedding = Buffer.from((output.data as Float32Array).buffer);

    await prisma.snippet.update({
      where: { id: snippet.id },
      data: { embedding },
    });
  }

  console.log('Embedding generation complete!');
}

// Call the main function and catch any errors
main().catch(console.error);
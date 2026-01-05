// apps/web/src/app/api/snippets/[id]/related/route.ts

import { NextResponse } from 'next/server';
import { prisma } from '@codestash/db';
import { cosineSimilarity } from '@/lib/cosine-similarity';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const sourceSnippet = await prisma.snippet.findUnique({
      where: { id: params.id },
    });

    if (!sourceSnippet?.embedding) {
      return NextResponse.json({ error: 'Source snippet not found or not embedded' }, { status: 404 });
    }

    // This is a "brute-force" search. For larger datasets, a vector database is needed.
    const allOtherSnippets = await prisma.snippet.findMany({
      where: { 
        isPublic: true,
        id: { not: params.id }, // Exclude the source snippet
        embedding: { not: null } // Only compare against snippets with embeddings
      },
    });

    // Convert the source embedding Buffer back to an array of numbers
    const sourceVector = Array.from(new Float32Array(sourceSnippet.embedding.buffer));

    const similarities = allOtherSnippets.map(snippet => {
      const targetVector = Array.from(new Float32Array(snippet.embedding!.buffer));
      const similarity = cosineSimilarity(sourceVector, targetVector);
      return { snippet, similarity };
    });

    // Sort by similarity score and take the top 3
    const topRelated = similarities
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 3)
      .map(item => item.snippet);

    return NextResponse.json(topRelated);

  } catch (error) {
    console.error(error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
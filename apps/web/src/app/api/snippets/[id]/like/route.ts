// apps/web/src/app/api/snippets/[id]/like/route.ts

import { NextResponse } from 'next/server';
import { prisma } from '@codestash/db';

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const snippetId = params.id;

    // Use Prisma's atomic increment operation for efficiency and safety
    const updatedSnippet = await prisma.snippet.update({
      where: {
        id: snippetId,
      },
      data: {
        likes: {
          increment: 1,
        },
      },
    });

    return NextResponse.json(updatedSnippet);
  } catch (error) {
    console.error('Error liking snippet:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
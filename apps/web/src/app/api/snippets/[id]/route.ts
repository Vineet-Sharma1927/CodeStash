// apps/web/src/app/api/snippets/[id]/route.ts

import { NextResponse } from 'next/server';
import { prisma } from '@codestash/db';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const snippet = await prisma.snippet.findUnique({
      where: { id: params.id },
      select: {
        id: true,
        title: true,
        likes: true,
        language: true,
        // Omit embedding and other large fields
      },
    });

    if (!snippet) {
      return new NextResponse('Snippet not found', { status: 404 });
    }

    return NextResponse.json(snippet);
  } catch (error) {
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
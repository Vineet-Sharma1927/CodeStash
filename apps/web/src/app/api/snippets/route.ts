// apps/web/src/app/api/snippets/route.ts

import { getServerSession } from 'next-auth/next';
import { NextResponse } from 'next/server';
import { prisma } from '@codestash/db';
import { authOptions } from '@/features/auth/config';

export async function POST(request: Request) {
  // 1. Authenticate the user
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return new NextResponse('Unauthorized', { status: 401 });
  }
  const userId = session.user.id;

  try {
    // 2. Parse and validate the request body
    const body = await request.json();
    const { title, code, language, isPublic , tags} = body;

    if (!title || !code || !language) {
      return new NextResponse('Missing required fields', { status: 400 });
    }

    const tagOperations = (tags || '')
      .split(',')
      .map((tag: string) => tag.trim())
      .filter((tag: string) => tag.length > 0)
      .map((tag: string) => ({
        where: { name: tag },
        create: { name: tag },
      }));

    // 3. Create the new snippet in the database
    const newSnippet = await prisma.snippet.create({
      data: {
        title,
        code,
        language,
        isPublic,
        authorId: userId, // Link the snippet to the logged-in user
      },
    });

    // 4. Return the newly created snippet
    return NextResponse.json(newSnippet, { status: 201 });
  } catch (error) {
    console.error('Error creating snippet:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

// ... (POST function from above)

// 👇 ADD A NEW GET FUNCTION FOR SEARCHING
// apps/web/src/app/api/snippets/route.ts

import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    const whereClause = {
      isPublic: true,
      ...(query && {
        OR: [
          // REMOVED mode: 'insensitive' from the following 3 lines
          { title: { contains: query } },
          { language: { contains: query } },
          { tags: { some: { name: { contains: query } } } },
        ],
      }),
    };

    const snippets = await prisma.snippet.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      include: { author: true, tags: true },
    });
    
    return NextResponse.json(snippets);
  } catch (error) {
    console.error('Error fetching snippets:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
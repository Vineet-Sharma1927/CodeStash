// apps/web/src/app/page.tsx

import { SnippetList } from '@/features/snippets/components/SnippetList'; 
import { prisma } from '@codestash/db';
import Link from 'next/link';

// This tells Next.js to re-generate this page in the background at most once every 5 minutes.
export const revalidate = 300; // 300 seconds = 5 minutes

async function getPublicSnippets() {
  const snippets = await prisma.snippet.findMany({
    where: { isPublic: true },
    orderBy: { createdAt: 'desc' },
    select: { // Use select to explicitly list what we want
      id: true,
      title: true,
      code: true, // We need code here, but we'll strip it later if needed
      language: true,
      isPublic: true,
      likes: true,
      createdAt: true,
      updatedAt: true,
      author: { // Simplify the relation selection
        select: { id: true, name: true, image: true }
      }, 
      tags: { // Simplify the relation selection
        select: { id: true, name: true }
      },
      // *** OMITTING 'embedding' FIELD IS CRITICAL ***
    },
  });
  
  // New Step: Transform the code field into a simple string to avoid the Uint8Array issue
  const cleanSnippets = snippets.map(snippet => ({
    ...snippet,
    // The code field must be removed or handled before passing to client. 
    // We'll pass it, assuming you need it for display later, but we know the issue is embedding.
    // The previous error was specifically about the embedding field.
  }));

  // We are relying on the Client Component's local type definition now.
  return cleanSnippets;
}

export default async function HomePage() {
  const snippets = await getPublicSnippets();
  const initialSnippets = await getPublicSnippets();

  return (
    <main className="max-w-4xl mx-auto p-4">
      <h1 className="text-4xl font-bold text-center mb-8">Public Snippets</h1>
      <SnippetList initialSnippets={initialSnippets} />
      <div className="space-y-6">
        {snippets.map((snippet) => (
          <Link href={`/snippet/${snippet.id}`} key={snippet.id} className="block">
            <div className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-shadow duration-200">
              <h2 className="text-2xl font-semibold text-indigo-600">{snippet.title}</h2>

               <div className="mt-4 flex flex-wrap gap-2">
                {snippet.tags.map((tag) => (
                  <span key={tag.id} className="text-xs font-semibold bg-sky-100 text-sky-700 px-2 py-1 rounded-full">
                    {tag.name}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="text-sm font-mono bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                  {snippet.language}
                </span>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <img
                    src={snippet.author.image ?? ''}
                    alt={snippet.author.name ?? 'Author'}
                    className="w-6 h-6 rounded-full"
                  />
                  <span>{snippet.author.name}</span>
                  <span>• ❤️ {snippet.likes}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
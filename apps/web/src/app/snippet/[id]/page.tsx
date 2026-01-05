// apps/web/src/app/snippet/[id]/page.tsx

import { prisma } from '@codestash/db';
import { notFound } from 'next/navigation';
import { LikeButton } from '@/features/snippets/components/LikeButton';
import { RelatedSnippets } from '@/features/snippets/components/RelatedSnippets';

// For syntax highlighting
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { SnippetExplainer } from '@/features/snippets/components/SnippetExplainer';

// Force dynamic rendering to avoid build-time database queries
export const dynamic = 'force-dynamic';

// Step 2: Fetch the data for a single snippet
async function getSnippet(id: string) {
  const snippet = await prisma.snippet.findUnique({
    where: { id },
    select: { // Again, use select to control what is fetched
      code: true,
      language: true,
      title: true,
      likes: true,
      id: true,
      isPublic: true,
      author: true,
      tags: true,
  }});
  return snippet;
}

// Step 3: The page component itself
export default async function SnippetPage({ params }: { params: { id: string } }) {
  const snippet = await getSnippet(params.id);

  if (!snippet || !snippet.isPublic) {
    return notFound();
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-white p-6 rounded-lg shadow-md border">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold">{snippet.title}</h1>
            <div className="flex items-center space-x-2 text-sm text-gray-500 mt-2">
              <img
                src={snippet.author.image ?? ''}
                alt={snippet.author.name ?? 'Author'}
                className="w-6 h-6 rounded-full"
              />
              <span>{snippet.author.name}</span>
            </div>
          </div>
          {/* Render the interactive Client Component */}
          <LikeButton snippetId={snippet.id} initialLikes={snippet.likes} />
        </div>

        <div className="text-sm font-mono bg-gray-800 text-white rounded-md">
          <SyntaxHighlighter language={snippet.language} style={vscDarkPlus} showLineNumbers>
            {snippet.code}
          </SyntaxHighlighter>
        </div>
      </div>
      <RelatedSnippets snippetId={snippet.id} />
      <SnippetExplainer snippetId={snippet.id} />
    </div>
  );
}
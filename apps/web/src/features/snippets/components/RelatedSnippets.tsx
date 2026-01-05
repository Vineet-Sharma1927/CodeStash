// apps/web/src/features/snippets/components/RelatedSnippets.tsx
'use client';

import useSWR from 'swr';
import Link from 'next/link';
import { fetcher } from '@/lib/fetcher';
import type { Snippet } from '@codestash/types';

export function RelatedSnippets({ snippetId }: { snippetId: string }) {
  const { data: relatedSnippets, error } = useSWR<Snippet[]>(
    `/api/snippets/${snippetId}/related`,
    fetcher
  );

  if (error) return <div>Failed to load related snippets.</div>;
  if (!relatedSnippets) return <div>Loading related...</div>;
  if (relatedSnippets.length === 0) return null;

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-4">Related Snippets</h3>
      <div className="space-y-4">
        {relatedSnippets.map((snippet) => (
          <Link href={`/snippet/${snippet.id}`} key={snippet.id} className="block bg-white p-4 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
            <h4 className="font-semibold text-indigo-700">{snippet.title}</h4>
            <p className="text-sm text-gray-600 font-mono mt-1">{snippet.language}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
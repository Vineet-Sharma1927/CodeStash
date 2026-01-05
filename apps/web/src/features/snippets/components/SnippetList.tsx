// apps/web/src/features/snippets/components/SnippetList.tsx

'use client';

import { useState } from 'react';
import useSWR from 'swr';
import Link from 'next/link';
import { fetcher } from '@/lib/fetcher'; 

// 1. DEFINE THE TYPE LOCALLY to match the server's SELECT statement
// This is the structure guaranteed to be sent from the server.
export interface SnippetWithRelations {
  id: string;
  title: string;
  code: string; // The full code is passed from the server
  language: string;
  isPublic: boolean;
  likes: number;
  createdAt: Date;
  updatedAt: Date;
  // Relations are now simplified objects
  author: {
    id: string;
    name: string | null;
    image: string | null;
  };
  tags: {
    id: string;
    name: string;
  }[];
  // NOTE: 'embedding' IS NOT HERE!
}

export function SnippetList({
  initialSnippets,
}: {
  // Use the new local type
  initialSnippets: SnippetWithRelations[];
}) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const { data: snippets, isLoading } = useSWR<SnippetWithRelations[]>(
    `/api/snippets?q=${searchTerm}`,
    fetcher,
    { fallbackData: initialSnippets }
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search snippets by title, language, or tag..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-2 mb-8 border border-gray-300 rounded-lg"
      />

      {isLoading && <p>Loading...</p>}

      <div className="space-y-6">
        {snippets?.map((snippet) => (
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
                   <img src={snippet.author.image ?? ''} alt={snippet.author.name ?? 'Author'} className="w-6 h-6 rounded-full"/>
                   <span>{snippet.author.name}</span>
                   <span>• ❤️ {snippet.likes}</span>
                 </div>
               </div>
             </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
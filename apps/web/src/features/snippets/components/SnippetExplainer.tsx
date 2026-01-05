// apps/web/src/features/snippets/components/SnippetExplainer.tsx
'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export function SnippetExplainer({ snippetId }: { snippetId: string }) {
  const [question, setQuestion] = useState('');
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setExplanation('');

    const response = await fetch(`/api/snippets/${snippetId}/explain`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });

    const data = await response.json();
    setExplanation(data.explanation);
    setIsLoading(false);
  };

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold mb-4">Ask about this snippet</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g., What does this hook do?"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
        />
        <button type="submit" disabled={isLoading} className="px-4 py-2 bg-indigo-600 text-white rounded-lg disabled:bg-indigo-300">
          {isLoading ? 'Generating...' : 'Get Explanation'}
        </button>
      </form>

      {explanation && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border prose">
            <ReactMarkdown>{explanation}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}
// apps/web/src/features/snippets/components/LikeButton.tsx

'use client';

import { useState } from 'react';
import useSWR from 'swr';
import { fetcher } from '@/lib/fetcher';

interface LikeButtonProps {
  snippetId: string;
  initialLikes: number;
}

interface Snippet {
  id: string;
  likes: number;
}

export function LikeButton({ snippetId, initialLikes }: LikeButtonProps) {
  // NEW: State to track if the user has liked in this session
  const [hasLiked, setHasLiked] = useState(false);

  const { data, mutate } = useSWR<Snippet>(
    `/api/snippets/${snippetId}`,
    fetcher,
    { fallbackData: { id: snippetId, likes: initialLikes } }
  );

  const handleLike = async () => {
    // Prevent multiple clicks
    if (hasLiked) return;
    setHasLiked(true);

    // FIX 1: Safer optimistic update
    mutate(
      (currentData) => {
        if (!currentData) {
          return { id: snippetId, likes: initialLikes + 1 };
        }
        return { ...currentData, likes: currentData.likes + 1 };
      },
      false
    );

    // Send the request to the server
    await fetch(`/api/snippets/${snippetId}/like`, {
      method: 'POST',
    });
  };

  const likesCount = data?.likes ?? initialLikes;

  return (
    <button
      onClick={handleLike}
      // FIX 2: Disable the button and change styles after clicking
      disabled={hasLiked}
      className={`py-2 px-4 rounded-md shadow-sm text-sm font-medium text-white transition-colors ${
        hasLiked
          ? 'bg-gray-400 cursor-not-allowed'
          : 'bg-red-500 hover:bg-red-600'
      }`}
    >
      ❤️ {likesCount} {likesCount === 1 ? 'Like' : 'Likes'}
    </button>
  );
}
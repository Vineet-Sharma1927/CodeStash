// apps/web/src/app/dashboard/page.tsx

import { getServerSession } from 'next-auth/next';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@codestash/db';
import { authOptions } from '@/features/auth/config';

// This function fetches data for a specific user on the server
async function getUserSnippets(userId: string) {
  const snippets = await prisma.snippet.findMany({
    where: {
      authorId: userId,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
  return snippets;
}

// This is a Server Component that runs entirely on the server
export default async function DashboardPage() {
  // 1. Protect the page by checking for a valid session
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    // Redirect to the sign-in page if not authenticated
    redirect('/api/auth/signin');
  }

  // 2. Fetch the user's data on the server
  const snippets = await getUserSnippets(session.user.id);

  // 3. Render the page with the fetched data
  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Your Dashboard</h1>
        <Link 
          href="/create" 
          className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
        >
          + New Snippet
        </Link>
      </div>

      {snippets.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-lg">
          <p className="text-gray-500">You haven't created any snippets yet.</p>
          <p className="mt-2 text-gray-500">
            Click the "New Snippet" button to get started!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {snippets.map((snippet) => (
            <div key={snippet.id} className="bg-white p-4 rounded-lg shadow border">
              <h2 className="text-xl font-semibold text-gray-800">{snippet.title}</h2>
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm font-mono bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {snippet.language}
                </span>
                <span className={`text-sm font-medium ${snippet.isPublic ? 'text-green-600' : 'text-red-600'}`}>
                  {snippet.isPublic ? 'Public' : 'Private'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
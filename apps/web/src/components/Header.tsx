// apps/web/src/components/Header.tsx

'use client';

import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

export function Header() {
  const { data: session, status } = useSession();
  const isLoading = status === 'loading';

  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl  mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex w-full justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-indigo-600">
              CodeStash
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {isLoading && <div className="text-gray-500">Loading...</div>}
            
            {!isLoading && session?.user && (
              <>
                <Link href="/dashboard" className="text-gray-600 hover:text-indigo-600">
                  Dashboard
                </Link>
                <span className="text-gray-700 font-medium hidden sm:block">
                  {session.user.name}
                </span>
                <img 
                  src={session.user.image ?? ''}
                  alt={session.user.name ?? ''}
                  className="w-2 h-2 rounded-full"
                />
                <button
                  onClick={() => signOut()}
                  className="px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                >
                  Sign Out
                </button>
              </>
            )}

            {!isLoading && !session?.user && (
              <button
                onClick={() => signIn('github')}
                className="px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              >
                Sign In with GitHub
              </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
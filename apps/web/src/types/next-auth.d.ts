// apps/web/src/types/next-auth.d.ts

import { type DefaultSession } from 'next-auth';

// Use module augmentation to extend the default types
declare module 'next-auth' {
  /**
   * Extend the built-in session types to include the user's ID
   */
  interface Session {
    user?: {
      id: string;
    } & DefaultSession['user']; // Keep the default properties
  }
}
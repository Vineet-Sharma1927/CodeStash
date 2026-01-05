// apps/web/src/app/api/auth/[...nextauth]/route.ts

import NextAuth from 'next-auth';
import { authOptions } from '@/features/auth/config'; // Adjust the import path if needed

// This is the handler that NextAuth uses to create the API endpoints
const handler = NextAuth(authOptions);

// NextAuth needs to handle both GET and POST requests
export { handler as GET, handler as POST };
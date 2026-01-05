/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@codestash/db', '@codestash/ui', '@codestash/types'],
  
  // 👇 ADD THIS LINE
  output: 'standalone',
};

module.exports = nextConfig;
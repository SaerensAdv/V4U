/** @type {import('next').NextConfig} */
const replitDomains = (process.env.REPLIT_DOMAINS || '').split(',').map((d) => d.trim()).filter(Boolean);

const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: [
    ...replitDomains,
    '*.replit.dev',
    '*.repl.co',
    '*.replit.app',
    '*.riker.replit.dev',
    '*.picard.replit.dev',
    '*.kirk.replit.dev',
    '*.janeway.replit.dev',
    '*.sisko.replit.dev',
    '*.archer.replit.dev',
  ],
};

export default nextConfig;

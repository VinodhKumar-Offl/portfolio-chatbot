import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
  async rewrites() {
    const destination = process.env.CHATBOT_API_URL || (process.env.NODE_ENV === 'development'
      ? 'http://127.0.0.1:5001/api/chatbot'
      : 'https://portfolio-chatbot-updated.onrender.com/api/chatbot');
    return [{ source: '/api/chatbot', destination }];
  },
};
export default nextConfig;

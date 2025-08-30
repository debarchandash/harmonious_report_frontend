import createPWA from 'next-pwa';

/** @type {import('next').NextConfig} */
const nextConfig = {};

const withPWA = createPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
});

export default withPWA(nextConfig);

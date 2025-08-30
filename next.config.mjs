import createPWA from 'next-pwa';

const withPWA = createPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
});

const nextConfig = {
  output: 'export', // Enable static export
  // Optional: trailingSlash: true,
  // Optional: distDir: 'dist',
};

export default withPWA(nextConfig);

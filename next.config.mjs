/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/chapters", destination: "/logs", permanent: false },
      { source: "/mascot", destination: "/", permanent: false },
    ];
  },
};
export default nextConfig;

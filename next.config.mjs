/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/chapters", destination: "/logs", permanent: false },
      { source: "/mascot", destination: "/", permanent: false },
      { source: "/characters/mask-phantom.glb", destination: "/game/assets/characters/whale-girl/mask-phantom.glb", permanent: false },
      // the older games, kept on the branch archive/older-games
      { source: "/game/:old(index|classic|neo|opening|act-01|sky-demo).html", destination: "/play", permanent: false },
    ];
  },
};
export default nextConfig;

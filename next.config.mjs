/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return ["/game/assets/city/parts/:name", "/game/assets/characters/whale-girl/parts/:name"].map(source => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    }));
  },
  async redirects() {
    return [
      { source: "/chapters", destination: "/logs", permanent: false },
      { source: "/mascot", destination: "/", permanent: false },
      { source: "/characters/mask-phantom.glb", destination: "/game/assets/characters/mask/mask-phantom.glb", permanent: false },
      { source: "/game/assets/characters/whale-girl/mask-phantom.glb", destination: "/game/assets/characters/mask/mask-phantom.glb", permanent: false },
      // the older games, kept on the branch archive/older-games
      { source: "/game/:old(index|classic|neo|opening|act-01|sky-demo).html", destination: "/play", permanent: false },
    ];
  },
};
export default nextConfig;

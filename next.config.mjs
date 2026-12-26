/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://www.youtube.com/watch?v=uE-1RPDqJAY",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;

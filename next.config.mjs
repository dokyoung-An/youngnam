/** @type {import('next').NextConfig} */
const nextConfig = {
  // 출력 디렉터리: 기본 `.next` (로컬만 개발할 때 권장).
  // 클라우드 동기화 폴더 안에서 -4094 잠금이 남으면 distDir: 'next-dist' 등으로 바꿔 시도.

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'picsum.photos', pathname: '/**' },
    ],
  },

  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = {
        type: 'memory',
        maxGenerations: 1,
      };
    }
    return config;
  },
};

export default nextConfig;

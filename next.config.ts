
import type { NextConfig } from 'next';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const repositoryName = 'muhammad-sohail-portfolio';

const nextConfig: NextConfig = {
  reactStrictMode: true,

  ...(isGitHubPages && {
    output: 'export',
    basePath: `/${repositoryName}`,
    assetPrefix: `/${repositoryName}/`,
  }),

  images: {
    unoptimized: true,
  },
};

export default nextConfig;

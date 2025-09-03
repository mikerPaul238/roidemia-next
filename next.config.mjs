/** @type {import('next').NextConfig} */
const nextConfig = {
    // output: 'export',
    experimental: {
      missingSuspenseWithCSRBailout: false,
    },
    // exportTrailingSlash: true,
    reactStrictMode: false,
    transpilePackages: ["next-mdx-remote"],
    images: {
      unoptimized: true,
      dangerouslyAllowSVG: true,
      remotePatterns: [
        {
          protocol: 'https',
          hostname: '**',
        },
      ],
    },
};

export default nextConfig;

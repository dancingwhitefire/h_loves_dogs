// Set GITHUB_PAGES=true (done in the GitHub Actions workflow) to build a static
// export that works under https://<user>.github.io/<repo>/. Without it, the
// config stays a normal Next.js build (e.g. for Vercel or local dev).
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = "h_loves_dogs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: ["frontend-take-home.fetch.com"],
    ...(isGithubPages && { unoptimized: true }),
  },
  ...(isGithubPages && {
    output: "export",
    basePath: `/${repoName}`,
    assetPrefix: `/${repoName}/`,
    trailingSlash: true,
  }),
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? `/${repoName}` : "",
  },
};

export default nextConfig;

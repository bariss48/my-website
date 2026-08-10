import type { NextConfig } from "next";

/**
 * GitHub Pages serves a project repo from a sub-path
 * (bariss48.github.io/my-website), so the site needs to know that prefix.
 * The deploy workflow fills this in from the repository name, and leaves it
 * empty for a `<user>.github.io` repo — so renaming the repo later needs no
 * change here. Locally it is empty, and `npm run dev` stays at "/".
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Emits a plain static site into `out/` — no Node server needed.
  output: "export",
  images: { unoptimized: true },
  basePath,
  trailingSlash: true,
  // Re-exported so client code can prefix plain hrefs such as the CV PDF;
  // Next only rewrites its own asset URLs, not raw <a href> strings.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;

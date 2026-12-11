import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

// GitHub Pages serves this project site under /Portfolio-R2
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/Portfolio-R2";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  images: {
    // No image optimization server on GitHub Pages; the loader prefixes basePath
    loader: "custom",
    loaderFile: "./src/utils/imageLoader.ts",
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
};

export default withMDX(nextConfig);

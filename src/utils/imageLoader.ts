// Static image loader for GitHub Pages: no resizing, just prefix the basePath to local paths.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  if (basePath && src.startsWith("/") && !src.startsWith(`${basePath}/`)) return `${basePath}${src}`;
  return src;
}

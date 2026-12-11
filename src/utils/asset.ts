// Prefix the GitHub Pages basePath to files in /public (for <video>, <a href> etc.).
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
  ico: "image/x-icon",
  html: "text/html",
  css: "text/css",
  js: "text/javascript",
  json: "application/json",
  txt: "text/plain",
  pdf: "application/pdf",
  woff2: "font/woff2",
};

export const mimeOf = (path: string): string =>
  TYPES[/\.([^./]+)$/.exec(path)?.[1]?.toLowerCase() ?? ""] ?? "application/octet-stream";

export const publicPart = (path: string): string => path.replace(/^public\//, "");

const safe = (path: string) => publicPart(path).replace(/[^\w.-]+/g, "-");

export const siteFile = (project: { id: string; siteUrl: string }, path: string, size: number) => ({
  id: `${project.id}--${safe(path)}`,
  filename: `${project.id}-${safe(path)}`,
  mimeType: mimeOf(path),
  filesize: size,
  path,
  project: project.id,
  liveUrl: `${project.siteUrl}${publicPart(path)}`,
});

export const repoOf = (remote: string | null | undefined): string | undefined => {
  const m = /github\.com[:/]([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/.exec(remote ?? "");
  return m ? `${m[1]}/${m[2]}` : undefined;
};

export const pagesUrl = (repo: string): string => {
  const [owner = "", name = ""] = repo.split("/");
  return `https://${owner.toLowerCase()}.github.io/${name}/`;
};

export const slug = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "project";

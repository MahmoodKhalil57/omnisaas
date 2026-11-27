import { z } from "zod";
import { siteFileRow } from "../validators/files.ts";
import { project, repo } from "../validators/projects.ts";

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

export const mime = z
  .string()
  .transform((path) => TYPES[/\.([^./]+)$/.exec(path)?.[1]?.toLowerCase() ?? ""] ?? "application/octet-stream");

export const slug = z.string().transform(
  (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "project",
);

export const repoFromRemote = z
  .string()
  .nullish()
  .transform((remote) => {
    const m = /github\.com[:/]([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/.exec(remote ?? "");
    return m ? `${m[1]}/${m[2]}` : undefined;
  });

export const pagesUrl = repo.transform((r) => {
  const [owner = "", name = ""] = r.split("/");
  return `https://${owner.toLowerCase()}.github.io/${name}/`;
});

const publicPart = (path: string) => path.replace(/^public\//, "");
const safe = (path: string) => publicPart(path).replace(/[^\w.-]+/g, "-");

export const siteFile = z
  .object({ project, path: z.string(), size: z.number().int().min(0) })
  .transform(({ project: p, path, size }) => ({
    id: `${p.id}--${safe(path)}`,
    filename: `${p.id}-${safe(path)}`,
    mimeType: mime.parse(path),
    filesize: size,
    path,
    project: p.id,
    liveUrl: `${p.siteUrl}${publicPart(path)}`,
  }))
  .pipe(siteFileRow);

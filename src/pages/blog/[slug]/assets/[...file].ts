import { createReadStream } from "node:fs";
import { Readable } from "node:stream";
import { extname } from "node:path";
import type { APIRoute } from "astro";

export function getStaticPaths() {
  const entries = import.meta.glob("/src/posts/*/assets/**/*", {
    query: "?url",
    import: "default",
  });
  const articles = import.meta.glob("/src/posts/*/index.md");
  return Object.keys(entries).flatMap((path) => {
    const [, , , slug, , ...parts] = path.split("/");
    if (
      !articles["/src/posts/" + slug + "/index.md"] ||
      parts.some((p) => p.startsWith("."))
    )
      return [];
    return [
      {
        params: { slug, file: parts.join("/") },
        props: { path: path.slice(1) },
      },
    ];
  });
}

const mime: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
};
export const GET: APIRoute = ({ props }) => {
  const stream = Readable.toWeb(createReadStream(props.path));
  return new Response(stream as ReadableStream, {
    headers: {
      "Content-Type":
        mime[extname(props.path).toLowerCase()] ?? "application/octet-stream",
    },
  });
};

import releases from "./src/releases.json" with { type: "json" };

export function route(request, assets, catalog = releases) {
  const match = /^\/release\/(\d+)\/?$/.exec(new URL(request.url).pathname);
  if (!match) return assets.fetch(request);
  if (!["GET", "HEAD"].includes(request.method))
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });

  const item = catalog.find(({ id }) => id === match[1]);
  if (!item) return new Response("资源不存在", { status: 404 });

  const mainland = request.cf?.country === "CN";
  return new Response(null, {
    status: 302,
    headers: {
      Location: new URL((mainland && item.shanghai) || item.github).href,
      "Cache-Control": "private, no-store",
    },
  });
}

export default {
  fetch(request, env) {
    return route(request, env.ASSETS);
  },
};

export default async (request, context) => {
  const accept = request.headers.get("accept") || "";
  if (accept.includes("text/markdown") || accept.includes("text/x-markdown") || accept.includes("application/x-markdown")) {
    const url = new URL("/llms-full.txt", request.url);
    const response = await fetch(url);
    const text = await response.text();
    return new Response(text, {
      status: 200,
      headers: {
        "content-type": "text/markdown; charset=utf-8",
        "vary": "Accept",
        "x-markdown-tokens": "2450",
        "cache-control": "public, max-age=0, must-revalidate"
      }
    });
  }
  return context.next();
};

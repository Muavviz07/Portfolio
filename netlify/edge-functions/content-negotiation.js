export default async (request, context) => {
  const accept = request.headers.get("accept");
  if (accept && accept.includes("text/markdown")) {
    return context.rewrite("/llms.txt");
  }
  return context.next();
};

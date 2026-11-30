
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Homepage: no redirect
    if (pathname === "/") {
      return env.ASSETS.fetch(request);
    }

    // Directory URLs: no redirect
    if (pathname.endsWith("/")) {
      return env.ASSETS.fetch(request);
    }

    // Files with extensions: serve directly
    const lastSegment = pathname.split("/").pop();

    if (lastSegment.includes(".")) {
      return env.ASSETS.fetch(request);
    }

    // Extensionless URLs: redirect to .html
    const target = new URL(url);
    target.pathname = pathname + ".html";

    return Response.redirect(target.toString(), 301);
  }
};

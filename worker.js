import checkout from "./api/checkout.js";
import order from "./api/order.js";
import download from "./api/download.js";
import webhook from "./api/webhook.js";
import { runNodeHandler } from "./api/_lib/cloudflare.js";

const routes = {
  "/api/checkout": checkout,
  "/api/order": order,
  "/api/download": download,
  "/api/webhook": webhook,
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    // Endereço único: www.nutritionslife.com.br → nutritionslife.com.br
    if (url.hostname.startsWith("www.")) {
      url.hostname = url.hostname.slice(4);
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    const handler = routes[pathname.replace(/\/$/, "")];
    if (handler) return runNodeHandler(handler, { request, env });
    if (pathname.startsWith("/api/")) {
      return new Response(JSON.stringify({ error: "Rota não encontrada." }), {
        status: 404,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};

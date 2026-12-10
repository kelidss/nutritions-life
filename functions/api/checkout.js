// Rota /api/checkout na Cloudflare Pages (usa a mesma função de api/checkout.js).
import handler from "../../api/checkout.js";
import { runNodeHandler } from "../../api/_lib/cloudflare.js";

export const onRequest = (context) => runNodeHandler(handler, context);

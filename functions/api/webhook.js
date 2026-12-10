// Rota /api/webhook na Cloudflare Pages (usa a mesma função de api/webhook.js).
import handler from "../../api/webhook.js";
import { runNodeHandler } from "../../api/_lib/cloudflare.js";

export const onRequest = (context) => runNodeHandler(handler, context);

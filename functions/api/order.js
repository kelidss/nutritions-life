// Rota /api/order na Cloudflare Pages (usa a mesma função de api/order.js).
import handler from "../../api/order.js";
import { runNodeHandler } from "../../api/_lib/cloudflare.js";

export const onRequest = (context) => runNodeHandler(handler, context);

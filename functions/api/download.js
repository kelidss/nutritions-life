// Rota /api/download na Cloudflare Pages (usa a mesma função de api/download.js).
import handler from "../../api/download.js";
import { runNodeHandler } from "../../api/_lib/cloudflare.js";

export const onRequest = (context) => runNodeHandler(handler, context);

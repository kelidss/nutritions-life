// Ponte para rodar as funções de /api (escritas no formato Node req/res) na Cloudflare Pages Functions.
// Cada arquivo em functions/api/ só chama runNodeHandler com a função correspondente.

/** Converte o Request da Cloudflare num req/res mínimos de Node e devolve um Response. */
export async function runNodeHandler(handler, context) {
  const { request, env } = context;

  // As variáveis configuradas no painel da Cloudflare chegam em env; as funções leem process.env.
  globalThis.process = globalThis.process || { env: {} };
  globalThis.process.env = globalThis.process.env || {};
  for (const [key, value] of Object.entries(env || {})) {
    if (typeof value === "string") globalThis.process.env[key] = value;
  }

  const url = new URL(request.url);
  const body = ["GET", "HEAD"].includes(request.method) ? undefined : await request.text();
  const headers = Object.fromEntries(request.headers);
  headers["x-forwarded-proto"] = headers["x-forwarded-proto"] || url.protocol.replace(":", "");
  headers["x-forwarded-host"] = headers["x-forwarded-host"] || url.host;

  const req = { method: request.method, url: url.pathname + url.search, headers, body };

  return new Promise((resolve) => {
    const responseHeaders = new Headers();
    const res = {
      statusCode: 200,
      setHeader: (name, value) => responseHeaders.set(name, String(value)),
      end: (data) => resolve(new Response(data ?? null, { status: res.statusCode, headers: responseHeaders })),
    };
    Promise.resolve(handler(req, res)).catch((error) => {
      resolve(new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      }));
    });
  });
}

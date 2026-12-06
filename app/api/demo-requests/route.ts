/* Demo-request API.
   POST  — JSON (fetch) or form-encoded (no-JS fallback; redirects back to /demo).
   GET   — list submissions; requires `Authorization: Bearer <ZEPHRA_ADMIN_TOKEN>`. */
import { timingSafeEqual } from "node:crypto";
import { listDemoRequests, rateLimited, saveDemoRequest, validateDemoRequest } from "@/lib/demo-requests";

const MAX_BYTES = 16_000;

export async function POST(request: Request) {
  const type = request.headers.get("content-type") ?? "";
  const isForm = type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data");
  const reply = (status: number, body: Record<string, unknown>, sent = false) =>
    isForm
      ? Response.redirect(new URL(sent ? "/demo?sent=1" : "/demo?error=1", request.url), 303)
      : Response.json(body, { status });

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES) return reply(413, { ok: false, error: "Request too large." });

  let raw: Record<string, unknown>;
  try {
    if (isForm) {
      const fd = await request.formData();
      raw = Object.fromEntries(fd.entries());
      raw.channels = fd.getAll("channels");
    } else if (type.includes("application/json")) {
      raw = (await request.json()) as Record<string, unknown>;
    } else {
      return reply(415, { ok: false, error: "Unsupported content type." });
    }
  } catch {
    return reply(400, { ok: false, error: "Invalid request body." });
  }
  if (!raw || typeof raw !== "object") return reply(400, { ok: false, error: "Invalid request body." });

  // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
  if (typeof raw.company_url === "string" && raw.company_url.trim() !== "") return reply(200, { ok: true }, true);

  const client = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  const tooMany = () => reply(429, { ok: false, error: "Too many requests. Please try again in a few minutes." });
  if (rateLimited(`${client}:attempts`, 30)) return tooMany(); // generous: typos and corrections are fine

  const result = validateDemoRequest(raw);
  if (!result.ok) return reply(422, { ok: false, error: "Please check the highlighted fields.", fields: result.errors });
  if (rateLimited(`${client}:saved`, 5)) return tooMany(); // strict: at most 5 stored requests per 10 minutes

  try {
    const saved = await saveDemoRequest(result.value);
    return reply(201, { ok: true, id: saved.id }, true);
  } catch (e) {
    console.error("[demo-requests] save failed", e);
    return reply(500, { ok: false, error: "We couldn't save your request. Please email hello@zephraai.com." });
  }
}

export async function GET(request: Request) {
  const token = process.env.ZEPHRA_ADMIN_TOKEN;
  const given = (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const ok = !!token && given.length === token.length && timingSafeEqual(Buffer.from(given), Buffer.from(token));
  if (!ok) return Response.json({ ok: false, error: "Unauthorised." }, { status: 401 });
  const items = await listDemoRequests();
  return Response.json({ ok: true, count: items.length, items }, { headers: { "Cache-Control": "no-store" } });
}

/* Demo-request backend: validation + storage. Server-only (uses node:fs). */
import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { CHALLENGES, PLATFORMS } from "./content";

export const CHANNEL_OPTIONS = [...PLATFORMS, "Not running ads yet"] as const;
export const SITUATION_OPTIONS = CHALLENGES.map((c) => c.title);

export type DemoRequestInput = {
  name: string; email: string; company: string; website?: string; role?: string;
  channels?: string[]; situation?: string; message?: string;
};
export type DemoRequest = DemoRequestInput & { id: string; createdAt: string; source: "web" };
export type FieldErrors = Partial<Record<keyof DemoRequestInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/** Validate untrusted input. Returns clean data or per-field error messages. */
export function validateDemoRequest(raw: Record<string, unknown>):
  | { ok: true; value: DemoRequestInput } | { ok: false; errors: FieldErrors } {
  const errors: FieldErrors = {};
  const name = str(raw.name), email = str(raw.email).toLowerCase(), company = str(raw.company);
  const website = str(raw.website), role = str(raw.role), situation = str(raw.situation), message = str(raw.message);
  const channelsRaw = Array.isArray(raw.channels) ? raw.channels : raw.channels ? [raw.channels] : [];
  const channels = channelsRaw.map(str).filter(Boolean);

  if (name.length < 2 || name.length > 80) errors.name = "Please enter your name.";
  if (!EMAIL.test(email) || email.length > 254) errors.email = "Please enter a valid work email.";
  if (company.length < 2 || company.length > 120) errors.company = "Please enter your company name.";
  if (website && (website.length > 200 || !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(website))) errors.website = "Please enter a valid website, e.g. example.com.";
  if (role.length > 80) errors.role = "Please keep this under 80 characters.";
  if (channels.some((c) => !(CHANNEL_OPTIONS as readonly string[]).includes(c))) errors.channels = "Please choose from the listed channels.";
  if (situation && !SITUATION_OPTIONS.includes(situation)) errors.situation = "Please choose one of the options.";
  if (message.length > 1000) errors.message = "Please keep your message under 1,000 characters.";

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { name, email, company, website: website || undefined, role: role || undefined, channels, situation: situation || undefined, message: message || undefined } };
}

/* Storage: append-only JSON Lines file. Set ZEPHRA_DATA_DIR to a persistent volume in production
   (serverless file systems are ephemeral — swap this module for a database/CRM there). */
const dataDir = () => process.env.ZEPHRA_DATA_DIR || path.join(process.cwd(), "data");
const file = () => path.join(dataDir(), "demo-requests.jsonl");

export async function saveDemoRequest(input: DemoRequestInput): Promise<DemoRequest> {
  const record: DemoRequest = { id: randomUUID(), createdAt: new Date().toISOString(), source: "web", ...input };
  await mkdir(dataDir(), { recursive: true });
  await appendFile(file(), JSON.stringify(record) + "\n", "utf8");
  return record;
}

export async function listDemoRequests(): Promise<DemoRequest[]> {
  try {
    const text = await readFile(file(), "utf8");
    return text.split("\n").filter(Boolean).map((l) => JSON.parse(l) as DemoRequest).reverse();
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

/* Simple in-memory rate limit (per server instance): 5 submissions per 10 minutes per client. */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, limit = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}

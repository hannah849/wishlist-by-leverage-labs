import { Redis } from "@upstash/redis";

export const config = { runtime: "edge" };

/**
 * Lazy-init so a missing env var at build time doesn't crash the module.
 * Vercel's Upstash Marketplace integration injects KV_REST_API_URL /
 * KV_REST_API_TOKEN (not the stock UPSTASH_REDIS_REST_* names).
 */
function getRedis() {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) {
    throw new Error(
      `Missing Upstash env vars (KV_REST_API_URL=${Boolean(url)}, KV_REST_API_TOKEN=${Boolean(token)}). ` +
        "Did you connect the Upstash store to this project?",
    );
  }
  return new Redis({ url, token });
}
const CLAIMS_KEY = "wishlist:claims";

type Claim = {
  giftId: string;
  claimedBy: string;
  claimedAt: number;
};

function parseStored(raw: unknown): Claim | null {
  if (!raw) return null;
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw) as Claim;
    } catch {
      return null;
    }
  }
  return raw as Claim;
}

export default async function handler(request: Request): Promise<Response> {
  const url = new URL(request.url);

  if (request.method === "GET") {
    const key = url.searchParams.get("key");
    const isOrganizer = Boolean(
      process.env.ORGANIZER_KEY && key === process.env.ORGANIZER_KEY,
    );

    const raw = await getRedis().hgetall<Record<string, unknown>>(CLAIMS_KEY);
    const claims: Record<string, Claim> = {};
    if (raw) {
      for (const [k, v] of Object.entries(raw)) {
        const parsed = parseStored(v);
        if (parsed) claims[k] = parsed;
      }
    }

    if (isOrganizer) return Response.json(claims);

    const flags: Record<string, boolean> = {};
    for (const k of Object.keys(claims)) flags[k] = true;
    return Response.json(flags);
  }

  if (request.method === "POST") {
    const body = (await request.json()) as { giftId: string; shopperName?: string };
    const name = body.shopperName?.trim() ?? "";
    if (!body.giftId || !name) {
      return Response.json({ error: "missing-fields" }, { status: 400 });
    }
    const claim: Claim = {
      giftId: body.giftId,
      claimedBy: name,
      claimedAt: Date.now(),
    };
    const created = await getRedis().hsetnx(CLAIMS_KEY, body.giftId, JSON.stringify(claim));
    if (created === 0) {
      return Response.json({ error: "already-claimed" }, { status: 409 });
    }
    return Response.json({ ok: true });
  }

  if (request.method === "DELETE") {
    const body = (await request.json()) as {
      giftId: string;
      key?: string;
      shopperName?: string;
    };
    if (!body.giftId) {
      return Response.json({ error: "missing-fields" }, { status: 400 });
    }
    // Path A: organizer release (any claim, any owner) via key.
    if (body.key && process.env.ORGANIZER_KEY && body.key === process.env.ORGANIZER_KEY) {
      await getRedis().hdel(CLAIMS_KEY, body.giftId);
      return Response.json({ ok: true });
    }
    // Path B: self-undo — only if the submitted name matches the claim.
    if (body.shopperName) {
      const raw = await getRedis().hget<unknown>(CLAIMS_KEY, body.giftId);
      const existing = parseStored(raw);
      if (!existing) return Response.json({ ok: true });
      const submitted = body.shopperName.trim().toLowerCase();
      const stored = (existing.claimedBy ?? "").trim().toLowerCase();
      if (submitted && submitted === stored) {
        await getRedis().hdel(CLAIMS_KEY, body.giftId);
        return Response.json({ ok: true });
      }
      return Response.json({ error: "name-mismatch" }, { status: 403 });
    }
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  return Response.json({ error: "method-not-allowed" }, { status: 405 });
}

import type { Claim } from "./types";

export async function fetchClaimFlags(): Promise<Record<string, boolean>> {
  const res = await fetch(`/api/claims`);
  if (!res.ok) throw new Error(`fetchClaimFlags failed: ${res.status}`);
  return res.json();
}

export async function fetchClaims(key: string): Promise<Record<string, Claim>> {
  const res = await fetch(`/api/claims?key=${encodeURIComponent(key)}`);
  if (!res.ok) throw new Error(`fetchClaims failed: ${res.status}`);
  return res.json();
}

export async function claimGift(
  giftId: string,
  shopperName: string,
): Promise<{ ok: true } | { ok: false; reason: string }> {
  const res = await fetch(`/api/claims`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ giftId, shopperName }),
  });
  if (res.status === 409) return { ok: false, reason: "already-claimed" };
  if (!res.ok) return { ok: false, reason: `http-${res.status}` };
  return { ok: true };
}

/**
 * Self-undo: server releases the claim only if the provided name matches
 * the name on the claim. Prevents other guests from accidentally
 * releasing someone else's claim.
 */
export async function undoMyClaim(
  giftId: string,
  shopperName: string,
): Promise<{ ok: true } | { ok: false; reason: string }> {
  const res = await fetch(`/api/claims`, {
    method: "DELETE",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ giftId, shopperName }),
  });
  if (res.status === 403) return { ok: false, reason: "name-mismatch" };
  if (!res.ok) return { ok: false, reason: `http-${res.status}` };
  return { ok: true };
}

/**
 * Organizer releases any claim. Requires the organizer key.
 */
export async function releaseClaim(giftId: string, key: string): Promise<boolean> {
  const res = await fetch(`/api/claims`, {
    method: "DELETE",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ giftId, key }),
  });
  return res.ok;
}

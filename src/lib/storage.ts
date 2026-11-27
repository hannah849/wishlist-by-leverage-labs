const NAME_KEY = "wishlist:shopper-name";
const MY_CLAIMS_KEY = "wishlist:my-claims";
const ORGANIZER_KEY_STORAGE = "wishlist:organizer-key";

export function getOrganizerKey(): string {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(ORGANIZER_KEY_STORAGE) ?? "";
}

export function setOrganizerKey(key: string): void {
  window.localStorage.setItem(ORGANIZER_KEY_STORAGE, key);
}

export function clearOrganizerKey(): void {
  window.localStorage.removeItem(ORGANIZER_KEY_STORAGE);
}

export function getShopperName(): string {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(NAME_KEY) ?? "";
}

export function setShopperName(name: string): void {
  window.localStorage.setItem(NAME_KEY, name);
}

/**
 * Per-device record of which gifts THIS shopper claimed. Used to render an
 * "Undo" affordance next to claims they made themselves. Not synced across
 * devices — if Grandma claims on her phone and opens on her laptop, she
 * won't see Undo on the laptop. Owner's Release still works in that case.
 */
export function getMyClaims(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(MY_CLAIMS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function addMyClaim(giftId: string): void {
  const current = getMyClaims();
  if (!current.includes(giftId)) {
    window.localStorage.setItem(MY_CLAIMS_KEY, JSON.stringify([...current, giftId]));
  }
}

export function removeMyClaim(giftId: string): void {
  const current = getMyClaims();
  window.localStorage.setItem(
    MY_CLAIMS_KEY,
    JSON.stringify(current.filter((id) => id !== giftId)),
  );
}

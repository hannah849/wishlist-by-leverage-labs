export type Gift = {
  /** Unique string. Anything works — e.g. "izzy-patagonia-nano-puff". */
  id: string;
  /** Display name of the gift. */
  name: string;
  /** Full product URL the shopper will visit to buy. */
  link: string;
  /** Path to the photo under /public (e.g. "/gifts/izzy-nano-puff.jpg"). */
  image: string;
  /** Optional price. Free-form string so you can write "$99" or "~$100". */
  price?: string;
  /** Optional details — size, color, notes. */
  details?: string;
};

export type Person = {
  slug: string;
  name: string;
  gifts: Gift[];
};

export type Claim = {
  giftId: string;
  claimedBy: string;
  claimedAt: number;
};

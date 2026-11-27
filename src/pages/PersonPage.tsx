import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { people } from "../data/wishlist";
import { fetchClaimFlags, claimGift, undoMyClaim } from "../lib/api";
import {
  getShopperName,
  setShopperName,
  getMyClaims,
  addMyClaim,
  removeMyClaim,
} from "../lib/storage";
import GiftCard from "../components/GiftCard";
import ClaimConfirmModal from "../components/ClaimConfirmModal";

export default function PersonPage() {
  const { slug } = useParams<{ slug: string }>();
  const person = people.find((p) => p.slug === slug);

  const [claimFlags, setClaimFlags] = useState<Record<string, boolean>>({});
  const [myClaims, setMyClaims] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Gift the shopper is in the middle of claiming (modal is open for it)
  const [pendingClaimId, setPendingClaimId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMyClaims(getMyClaims());
  }, []);

  useEffect(() => {
    if (!person) return;
    fetchClaimFlags()
      .then(setClaimFlags)
      .catch((e) => setError(e.message));
  }, [person]);

  if (!person) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-20 text-center">
        <h1 className="font-display text-[28px]">Person not found</h1>
        <p className="mt-3 text-ink-muted">
          <Link to="/shop" className="underline">
            Go back to the list.
          </Link>
        </p>
      </div>
    );
  }

  const pendingGift = pendingClaimId
    ? person.gifts.find((g) => g.id === pendingClaimId) ?? null
    : null;

  async function handleConfirmClaim(name: string) {
    if (!pendingClaimId) return;
    setSubmitting(true);
    const result = await claimGift(pendingClaimId, name);
    setSubmitting(false);
    if (result.ok) {
      setShopperName(name);
      addMyClaim(pendingClaimId);
      setMyClaims(getMyClaims());
      setClaimFlags({ ...claimFlags, [pendingClaimId]: true });
      setPendingClaimId(null);
    } else if (result.reason === "already-claimed") {
      fetchClaimFlags().then(setClaimFlags);
      alert("That gift was just claimed by someone else.");
      setPendingClaimId(null);
    } else {
      alert("Claim failed. Try again in a moment.");
    }
  }

  async function handleUndo(giftId: string) {
    const myName = getShopperName();
    if (!myName) return;
    if (!confirm("Undo your claim? The gift will become available again.")) return;
    const result = await undoMyClaim(giftId, myName);
    if (result.ok) {
      removeMyClaim(giftId);
      setMyClaims(getMyClaims());
      setClaimFlags({ ...claimFlags, [giftId]: false });
    } else if (result.reason === "name-mismatch") {
      alert("Couldn't undo — the claim is under a different name.");
    } else {
      alert("Undo failed. Try again in a moment.");
    }
  }

  const available = person.gifts.filter((g) => !claimFlags[g.id]);
  const claimed = person.gifts.filter((g) => claimFlags[g.id]);

  return (
    <section className="mx-auto max-w-5xl px-5 pt-10 pb-20 md:pt-16">
      {pendingGift && (
        <ClaimConfirmModal
          giftName={pendingGift.name}
          defaultName={getShopperName()}
          submitting={submitting}
          onConfirm={handleConfirmClaim}
          onCancel={() => setPendingClaimId(null)}
        />
      )}

      <div className="text-center mb-8 md:mb-12">
        <Link
          to="/shop"
          className="text-[12px] text-ink-muted uppercase tracking-[0.18em] hover:text-ink"
        >
          &larr; All people
        </Link>
        <h1 className="mt-4 font-display text-[36px] md:text-[48px] leading-[1.05] tracking-tight">
          {person.name}&rsquo;s wishlist
        </h1>
      </div>

      {error && (
        <div className="text-center text-ink-muted">
          Couldn&rsquo;t load claim status. Refresh in a moment.
        </div>
      )}

      {person.gifts.length === 0 && (
        <div className="text-center text-ink-muted py-10">Nothing on this list yet.</div>
      )}

      {available.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
          {available.map((g) => (
            <GiftCard
              key={g.id}
              gift={g}
              onClaim={() => setPendingClaimId(g.id)}
              canClaim
            />
          ))}
        </div>
      )}

      {available.length === 0 && claimed.length > 0 && (
        <div className="text-center text-ink-muted py-6">
          <div className="font-display text-[22px] text-ink">All gifts claimed</div>
          <div className="mt-2 text-[14px]">Thanks for shopping.</div>
        </div>
      )}

      {claimed.length > 0 && (
        <div className="mt-14">
          <div className="font-display text-[22px] md:text-[28px] tracking-tight text-ink text-center mb-6">
            Already claimed
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 opacity-70">
            {claimed.map((g) => {
              const isMine = myClaims.includes(g.id);
              return (
                <GiftCard
                  key={g.id}
                  gift={g}
                  claimed
                  showClaimedLabel
                  onUndo={isMine ? () => handleUndo(g.id) : undefined}
                />
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

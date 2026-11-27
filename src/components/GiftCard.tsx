import type { Gift, Claim } from "../lib/types";
import Button from "./Button";

type Props = {
  gift: Gift;
  claimed?: boolean;
  /** Full claim record (name, timestamp). Passed in organizer view. */
  claim?: Claim | null;
  onClaim?: () => void;
  canClaim?: boolean;
  showClaimedLabel?: boolean;
  /** Called when the person who claimed wants to undo their own claim. */
  onUndo?: () => void;
};

export default function GiftCard({
  gift,
  claimed,
  claim,
  onClaim,
  canClaim,
  showClaimedLabel,
  onUndo,
}: Props) {
  const strikeName = claimed && showClaimedLabel;

  return (
    <article className="border border-hairline rounded-[12px] overflow-hidden bg-background flex flex-col">
      <a href={gift.link} target="_blank" rel="noopener noreferrer" className="block">
        <div className="aspect-[4/3] w-full bg-background overflow-hidden">
          <img
            src={gift.image}
            alt={gift.name}
            className="w-full h-full object-contain"
            loading="lazy"
          />
        </div>
      </a>
      <div className="p-3 md:p-4 flex flex-col flex-1">
        <a
          href={gift.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`block font-display text-[14px] md:text-[16px] leading-[1.2] text-ink hover:text-ink-muted line-clamp-2 ${
            strikeName ? "line-through decoration-ink/60" : ""
          }`}
        >
          {gift.name}
        </a>
        {(gift.price || gift.details) && (
          <div className="mt-1.5 text-[12px] text-ink-muted">
            {gift.price && <span className="text-ink">{gift.price}</span>}
            {gift.price && gift.details && <span> &middot; </span>}
            {gift.details && <span>{gift.details}</span>}
          </div>
        )}

        {/* Organizer-only: who claimed it */}
        {claim && claim.claimedBy && (
          <div className="mt-2 text-[12px] text-ink">
            Claimed by <span className="font-semibold">{claim.claimedBy}</span>
          </div>
        )}

        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <a
            href={gift.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] underline decoration-ink/30 underline-offset-4 hover:decoration-ink text-ink"
          >
            Link to buy
          </a>
          {!claimed && onClaim && (
            <Button variant="primary" size="sm" onClick={onClaim} disabled={!canClaim}>
              Claim
            </Button>
          )}
          {onUndo && (
            <button
              type="button"
              onClick={onUndo}
              className="text-[12px] underline decoration-ink/30 underline-offset-4 hover:decoration-ink text-ink"
            >
              Undo claim
            </button>
          )}
          {showClaimedLabel && !claim && !onUndo && (
            <span className="inline-flex items-center h-8 px-3 text-[12px] text-ink-muted rounded-[8px] border border-hairline">
              Claimed
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

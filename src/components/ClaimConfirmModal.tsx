import { useState, useEffect, useRef } from "react";
import Button from "./Button";

type Props = {
  giftName: string;
  defaultName: string;
  submitting?: boolean;
  onConfirm: (name: string) => void;
  onCancel: () => void;
};

/**
 * Shown when a shopper taps "Claim" on a gift. Collects their name (prefilled
 * if we have one from a previous claim on this device) and requires explicit
 * confirmation. The confirmation step also catches accidental taps.
 */
export default function ClaimConfirmModal({
  giftName,
  defaultName,
  submitting,
  onConfirm,
  onCancel,
}: Props) {
  const [value, setValue] = useState(defaultName);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Autofocus after mount so the user can start typing immediately if the
    // field is empty, or just tap Confirm if we prefilled.
    if (!defaultName) inputRef.current?.focus();
  }, [defaultName]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || submitting) return;
    onConfirm(trimmed);
  }

  return (
    <div className="fixed inset-0 z-50 bg-ink/40 flex items-center justify-center px-5">
      <form
        onSubmit={handleSubmit}
        className="bg-background w-full max-w-md rounded-[14px] p-6 md:p-8 shadow-xl"
      >
        <div className="text-[12px] uppercase tracking-[0.18em] text-ink-muted">
          Claim this gift
        </div>
        <h2 className="mt-2 font-display text-[22px] leading-[1.15] tracking-tight">
          {giftName}
        </h2>

        <label className="block mt-6">
          <span className="block text-[12px] uppercase tracking-[0.14em] text-ink-muted mb-1.5">
            Your name
          </span>
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. Grandma Jane"
            className="w-full h-12 px-4 rounded-[10px] border border-hairline focus:border-ink outline-none text-[16px]"
          />
        </label>
        <p className="mt-2 text-[12px] text-ink-muted">
          Only the wishlist owner can see your name.
        </p>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 h-12 rounded-[10px] border border-hairline text-ink hover:bg-cream text-[15px]"
          >
            Cancel
          </button>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="flex-1"
            disabled={!value.trim() || submitting}
          >
            {submitting ? "Claiming..." : "Confirm claim"}
          </Button>
        </div>
      </form>
    </div>
  );
}

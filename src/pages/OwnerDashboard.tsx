import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { people, WISHLIST_TITLE } from "../data/wishlist";
import { fetchClaims, releaseClaim } from "../lib/api";
import {
  getOrganizerKey,
  setOrganizerKey,
  clearOrganizerKey,
} from "../lib/storage";
import type { Claim } from "../lib/types";
import GiftCard from "../components/GiftCard";
import Button from "../components/Button";

/**
 * Root route. If the device has a stored organizer key, renders the owner
 * dashboard. Otherwise renders a sign-in gate. Also accepts a legacy
 * `?key=…` query param (from the pre-refactor organizer URL) — saves it to
 * localStorage and strips the param from the URL.
 */
export default function OwnerDashboard() {
  const [params, setParams] = useSearchParams();
  const [storedKey, setStoredKey] = useState<string>("");

  // On mount: migrate legacy ?key= URLs into localStorage, then read stored key.
  useEffect(() => {
    const urlKey = params.get("key");
    if (urlKey) {
      setOrganizerKey(urlKey);
      params.delete("key");
      setParams(params, { replace: true });
    }
    setStoredKey(getOrganizerKey());
  }, [params, setParams]);

  if (!storedKey) {
    return <OwnerGate onSignIn={(k) => setStoredKey(k)} />;
  }

  return <OwnerContent organizerKey={storedKey} onSignOut={() => setStoredKey("")} />;
}

function OwnerGate({ onSignIn }: { onSignIn: (key: string) => void }) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    setOrganizerKey(trimmed);
    onSignIn(trimmed);
  }

  return (
    <section className="mx-auto max-w-md px-5 pt-20 pb-20">
      <div className="text-center mb-8">
        <div className="text-[12px] uppercase tracking-[0.18em] text-ink-muted">
          {WISHLIST_TITLE}
        </div>
        <h1 className="mt-2 font-display text-[32px] md:text-[40px] leading-[1.05] tracking-tight">
          Organizer sign-in
        </h1>
        <p className="mt-3 text-[14px] text-ink-muted">
          Enter your organizer key to manage this wishlist. (This is the
          password you set when the site was deployed.)
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Organizer key"
          className="w-full h-12 px-4 rounded-[10px] border border-hairline focus:border-ink outline-none text-[16px]"
          autoFocus
        />
        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={!value.trim()}>
          Sign in
        </Button>
      </form>

      <div className="mt-10 text-center">
        <Link
          to="/shop"
          className="text-[14px] text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
        >
          Just here to shop? Go to the shopping view &rarr;
        </Link>
      </div>
    </section>
  );
}

function OwnerContent({
  organizerKey,
  onSignOut,
}: {
  organizerKey: string;
  onSignOut: () => void;
}) {
  const navigate = useNavigate();
  const [claims, setClaims] = useState<Record<string, Claim>>({});
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    try {
      const data = await fetchClaims(organizerKey);
      setClaims(data);
      setError(null);
      setLoaded(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Load failed");
    }
  }

  useEffect(() => {
    refresh();
  }, [organizerKey]);

  async function handleRelease(giftId: string) {
    if (!confirm("Mark this gift unclaimed? It will become available again.")) return;
    const ok = await releaseClaim(giftId, organizerKey);
    if (ok) refresh();
    else alert("Couldn't unclaim. Your key may be wrong — try signing in again.");
  }

  function handleSignOut() {
    clearOrganizerKey();
    onSignOut();
  }

  const shopUrl =
    typeof window !== "undefined" ? `${window.location.origin}/shop` : "/shop";

  return (
    <section className="mx-auto max-w-6xl px-5 pt-10 pb-24">
      <div className="text-center mb-6">
        <div className="text-[12px] uppercase tracking-[0.18em] text-ink-muted">
          Organizer &middot; {WISHLIST_TITLE}
        </div>
        <h1 className="mt-2 font-display text-[32px] md:text-[42px] leading-[1.05] tracking-tight">
          Who claimed what
        </h1>
        <p className="mt-3 text-[13px] text-ink-muted max-w-md mx-auto">
          To add a new gift, open this repo in Claude Code and say &ldquo;Let&rsquo;s add a gift.&rdquo;
        </p>
      </div>

      {/* Share-link band */}
      <div className="border border-hairline rounded-[14px] p-4 md:p-5 mb-10 flex flex-col md:flex-row md:items-center gap-3 md:gap-4 bg-background">
        <div className="flex-1 min-w-0">
          <div className="text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-0.5">
            Share this link with family
          </div>
          <div className="font-mono text-[13px] md:text-[14px] text-ink truncate">
            {shopUrl}
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              navigator.clipboard.writeText(shopUrl);
              alert("Shopping link copied.");
            }}
          >
            Copy shopping link
          </Button>
          <Button variant="ghost" size="md" onClick={() => navigate("/shop")}>
            Preview
          </Button>
        </div>
      </div>

      {error && (
        <div className="text-center text-ink-muted mb-8">
          Couldn&rsquo;t load claims — your key may be wrong.{" "}
          <button onClick={handleSignOut} className="underline">
            Sign out
          </button>
        </div>
      )}

      {!loaded && !error && <div className="text-center text-ink-muted">Loading&hellip;</div>}

      {loaded &&
        people.map((person) => (
          <div key={person.slug} className="mb-14">
            <div className="flex items-baseline justify-between mb-5 border-b border-hairline pb-2">
              <h2 className="font-display text-[22px] text-ink">{person.name}</h2>
              <span className="text-[12px] text-ink-muted">
                {person.gifts.length} {person.gifts.length === 1 ? "gift" : "gifts"}
              </span>
            </div>
            {person.gifts.length === 0 ? (
              <div className="text-[14px] text-ink-muted">No gifts yet.</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
                {person.gifts.map((g) => {
                  const claim = claims[g.id] ?? null;
                  return (
                    <div key={g.id} className="flex flex-col">
                      <GiftCard gift={g} claim={claim} claimed={Boolean(claim)} />
                      {claim && (
                        <div className="mt-2 flex justify-end">
                          <button
                            onClick={() => handleRelease(g.id)}
                            className="text-[12px] text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                          >
                            Mark unclaimed
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}

      <div className="mt-20 text-center">
        <button
          onClick={handleSignOut}
          className="text-[12px] text-ink-muted underline decoration-ink/20 underline-offset-4 hover:text-ink"
        >
          Sign out of organizer view
        </button>
      </div>
    </section>
  );
}

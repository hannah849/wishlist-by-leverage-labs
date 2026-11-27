import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center">
      <div className="text-[12px] uppercase tracking-[0.18em] text-ink-muted">404</div>
      <h1 className="mt-2 font-display text-[36px] leading-[1.05] tracking-tight">
        Nothing here.
      </h1>
      <p className="mt-4">
        <Link to="/" className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
          Back to the wishlist.
        </Link>
      </p>
    </section>
  );
}

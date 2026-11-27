import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-background border-b border-hairline/80">
      <div className="mx-auto max-w-5xl px-5 py-5 flex items-center justify-center md:justify-start">
        <Link to="/shop" className="inline-flex flex-col items-center md:items-start gap-1.5 group">
          <span
            className="wordmark text-[34px] md:text-[42px] leading-none text-ink"
            style={{ letterSpacing: "-0.015em" }}
          >
            Wishlist
          </span>
          <span className="text-ink-muted text-[10px] uppercase tracking-[0.16em]">
            by Leverage Labs
          </span>
        </Link>
      </div>
    </header>
  );
}

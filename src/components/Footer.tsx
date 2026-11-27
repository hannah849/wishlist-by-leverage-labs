import Wordmark from "./Wordmark";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 bg-background border-t border-hairline/80">
      <div className="mx-auto max-w-5xl px-5 py-12 flex flex-col items-center gap-5 text-center">
        <a
          href="https://leveragelabs.io"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center gap-2 hover:opacity-80"
        >
          <span className="text-[15px] text-ink inline-flex items-center gap-3">
            <span>Build your own wishlist at</span>
            <Wordmark sizeClass="h-5" />
          </span>
          <span className="text-[12px] text-ink-muted group-hover:text-ink inline-flex items-center gap-1">
            leveragelabs.io
            <span aria-hidden>&rarr;</span>
          </span>
        </a>
        <div className="text-[12px] text-ink-muted">
          &copy; Leverage Labs {year}
        </div>
      </div>
    </footer>
  );
}

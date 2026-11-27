import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { people, WISHLIST_TITLE } from "../data/wishlist";

export default function HomePage() {
  const navigate = useNavigate();

  // If there's only one person on the list, skip the picker.
  useEffect(() => {
    if (people.length === 1) {
      navigate(`/shop/${people[0].slug}`, { replace: true });
    }
  }, [navigate]);

  if (people.length === 1) return null;

  return (
    <section className="mx-auto max-w-5xl px-5 pt-12 pb-20 md:pt-20">
      <div className="text-center mb-10 md:mb-16">
        <div className="text-ink-muted text-[12px] uppercase tracking-[0.18em] mb-3">
          {WISHLIST_TITLE}
        </div>
        <h1 className="font-display text-[34px] md:text-[48px] leading-[1.05] tracking-tight">
          Who are you shopping{" "}for?
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
        {people.map((person) => (
          <Link
            key={person.slug}
            to={`/shop/${person.slug}`}
            className="group block rounded-[14px] border border-hairline bg-canvas hover:bg-cream transition-colors py-10 md:py-16 text-center"
          >
            <div className="font-display text-[26px] md:text-[32px] text-ink">
              {person.name}
            </div>
            <div className="mt-2 text-[13px] text-ink-muted group-hover:text-ink">
              See their list &rarr;
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

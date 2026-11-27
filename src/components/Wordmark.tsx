type Props = {
  /** Tailwind height class (e.g. "h-5"). Width auto-scales. */
  sizeClass?: string;
  className?: string;
};

/**
 * The Leverage Labs wordmark rendered from the brand PNG (same file used on
 * leveragelabs.io). Using the asset directly preserves the exact letterform
 * and chartreuse highlight proportion, rather than reconstructing it in CSS.
 */
export default function Wordmark({ sizeClass = "h-5", className = "" }: Props) {
  return (
    <img
      src="/leverage-labs-wordmark.png"
      alt="Leverage Labs"
      className={`${sizeClass} w-auto inline-block align-middle ${className}`}
    />
  );
}

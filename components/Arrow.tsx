/**
 * The arrows, drawn instead of typed: Domine has none, so every browser would
 * borrow a different one from another font. They take the size and colour of the text.
 */
const SHAFT = "M0 17h59V0l21 21.5L59 43V26H0z";

export default function Arrow({ to = "right" }: { to?: "right" | "left" | "out" }) {
  if (to === "out")
    return (
      <svg className="arrow-out" viewBox="0 0 60 60" fill="currentColor" aria-hidden>
        <path d="M-5 25H42V9L66 30 42 51V35H-5z" transform="rotate(-45 30 30)" />
      </svg>
    );
  return (
    <svg className="arrow" viewBox="0 0 80 43" fill="currentColor" aria-hidden>
      <path d={SHAFT} transform={to === "left" ? "rotate(180 40 21.5)" : undefined} />
    </svg>
  );
}

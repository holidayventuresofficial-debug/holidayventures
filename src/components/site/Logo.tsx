// Letters-only dimensional wordmark. Replace this single component when the client supplies final artwork.
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo-3d ${light ? "logo-3d-light" : ""}`} aria-label="Holiday Ventures">
      <span className="logo-3d-word" aria-hidden="true">HOLIDAY</span>
      <span className="logo-3d-word logo-3d-word-small" aria-hidden="true">VENTURES</span>
    </span>
  );
}

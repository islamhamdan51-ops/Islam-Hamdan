/** One seedling. Grows from its base when an ancestor gets data-in (see globals.css). */
export function Sprout({ className = "" }: { className?: string }) {
  return (
    <svg className={`sprout ${className}`} viewBox="0 0 40 60" aria-hidden="true">
      <path className="stem" d="M20 60C20 44 18 32 21 12" />
      <path d="M20 40C10 40 5 34 3 26c10 0 16 5 17 14Z" />
      <path d="M20 31c8-1 14-6 16-15-10 1-16 6-16 15Z" />
      <path d="M21 14c-5-3-6-8-4-13 5 3 7 8 4 13Z" />
    </svg>
  );
}

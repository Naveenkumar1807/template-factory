interface VegBadgeProps {
  isVeg: boolean;
  showLabel?: boolean;
}

/**
 * Authentic FSSAI-style Vegetarian / Non-Vegetarian indicator mark.
 */
export function VegBadge({ isVeg, showLabel = false }: VegBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`inline-flex h-4 w-4 items-center justify-center border-[1.5px] ${
          isVeg ? "border-leaf" : "border-crimson"
        }`}
        aria-label={isVeg ? "Vegetarian" : "Non-Vegetarian"}
        title={isVeg ? "Pure Vegetarian" : "Non-Vegetarian"}
      >
        {isVeg ? (
          <span className="h-2 w-2 rounded-full bg-leaf" />
        ) : (
          <span className="h-0 w-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-crimson" />
        )}
      </span>
      {showLabel && (
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {isVeg ? "Veg" : "Non-Veg"}
        </span>
      )}
    </span>
  );
}

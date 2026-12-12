import type { DietaryType } from "@/site.config";

interface DietaryBadgeProps {
  dietary: DietaryType;
  showLabel?: boolean;
}

export function DietaryBadge({ dietary, showLabel = true }: DietaryBadgeProps) {
  const isVeg = dietary === "veg";

  return (
    <span
      className="inline-flex items-center gap-2 text-xs font-medium text-ink"
      aria-label={isVeg ? "Vegetarian" : "Non-Vegetarian"}
    >
      <span
        className={`inline-block h-2.5 w-2.5 rounded-full ${
          isVeg ? "bg-veg" : "bg-accent"
        }`}
        aria-hidden="true"
      />
      {showLabel && <span>{isVeg ? "Vegetarian" : "Non-Veg"}</span>}
    </span>
  );
}

interface SpiceMeterProps {
  level: 0 | 1 | 2 | 3;
}

export function SpiceMeter({ level }: SpiceMeterProps) {
  if (level === 0) return null;
  const labels = ["", "Gentle Spice", "Medium Heat", "Coastal Fiery"];
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs text-muted"
      title={labels[level]}
      aria-label={labels[level]}
    >
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            className={`h-1.5 w-1.5 rounded-full ${
              dot <= level ? "bg-accent" : "bg-hairline"
            }`}
          />
        ))}
      </span>
      <span>{labels[level]}</span>
    </span>
  );
}

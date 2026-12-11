import type { DietaryType } from "@/site.config";

interface DietaryBadgeProps {
  dietary: DietaryType;
  showLabel?: boolean;
}

export function DietaryBadge({ dietary, showLabel = true }: DietaryBadgeProps) {
  const isVeg = dietary === "veg";

  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-ink"
      aria-label={isVeg ? "Vegetarian" : "Non-Vegetarian"}
    >
      <span
        className={`flex h-4 w-4 items-center justify-center rounded-[2px] border-[1.5px] ${
          isVeg ? "border-jade" : "border-terracotta"
        }`}
        aria-hidden="true"
      >
        {isVeg ? (
          <span className="h-2 w-2 rounded-full bg-jade" />
        ) : (
          <span className="h-0 w-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-terracotta" />
        )}
      </span>
      {showLabel && <span>{isVeg ? "Veg" : "Non-Veg"}</span>}
    </span>
  );
}

interface SpiceMeterProps {
  level: 0 | 1 | 2 | 3;
}

export function SpiceMeter({ level }: SpiceMeterProps) {
  if (level === 0) return null;
  const labels = ["", "Mild Spice", "Medium Heat", "Coastal Fiery"];
  return (
    <span
      className="inline-flex items-center gap-1 font-mono text-[11px] text-muted"
      title={labels[level]}
      aria-label={labels[level]}
    >
      {[1, 2, 3].map((dot) => (
        <span
          key={dot}
          className={`h-1.5 w-1.5 rounded-full ${
            dot <= level ? "bg-terracotta" : "bg-hairline"
          }`}
          aria-hidden="true"
        />
      ))}
      <span className="ml-1">{labels[level]}</span>
    </span>
  );
}

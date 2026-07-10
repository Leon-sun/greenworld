import { formatEmissionValue } from "@/lib/format/formatEmission";

interface EmissionNumberProps {
  kgCo2e: number;
  className?: string;
}

export function EmissionNumber({ kgCo2e, className }: EmissionNumberProps) {
  const formatted = formatEmissionValue(kgCo2e);

  return (
    <span className={className}>
      <span>{formatted.displayValue.toLocaleString()}</span>{" "}
      <span className="text-[0.62em]">{formatted.displayUnit}</span>
    </span>
  );
}

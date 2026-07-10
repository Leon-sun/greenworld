import { AlertTriangle } from "lucide-react";

export function PlaceholderWarning() {
  return (
    <div
      className="flex items-start gap-3 rounded-2xl border border-chalk-yellow/50 bg-chalk-yellow/10 p-4 text-sm text-chalk-paper"
      role="status"
    >
      <AlertTriangle aria-hidden="true" className="mt-0.5 shrink-0 text-chalk-yellow" size={20} />
      <p>
        This result uses development placeholder data. Treat it as a calculator
        wiring check until authoritative regional factors are added.
      </p>
    </div>
  );
}

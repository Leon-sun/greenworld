import { CircleDollarSign, ClipboardList, TreePine } from "lucide-react";
import { EmissionNumber } from "@/components/EmissionNumber";
import { PlaceholderWarning } from "@/components/PlaceholderWarning";
import { getEmissionFactor } from "@/lib/calculations/factors";
import { formatKg, roundForDisplay } from "@/lib/format/formatEmission";
import type { GasolineCarEmissionResult } from "@/types/emissions";

interface ResultCardProps {
  result: GasolineCarEmissionResult;
}

export function ResultCard({ result }: ResultCardProps) {
  const factor = getEmissionFactor(result.factorId);
  const assumptions = [...result.assumptions, ...result.contextComparisons.assumptions];
  const carbonCaptureCost = new Intl.NumberFormat("en-US", {
    currency: "USD",
    maximumFractionDigits: result.contextComparisons.carbonCaptureCostUsd < 10 ? 2 : 0,
    minimumFractionDigits: result.contextComparisons.carbonCaptureCostUsd < 10 ? 2 : 0,
    style: "currency"
  }).format(result.contextComparisons.carbonCaptureCostUsd);

  return (
    <section className="scribble-panel result-glow p-5 sm:p-7" aria-labelledby="result-heading">
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <ClipboardList aria-hidden="true" className="text-chalk-yellow" size={26} />
          <h2 id="result-heading" className="hand-title text-3xl font-black">
            Estimated result
          </h2>
        </div>

        {result.usedPlaceholderFactor ? <PlaceholderWarning /> : null}

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-chalk-muted">
            Total trip emissions
          </p>
          <EmissionNumber className="hand-title text-6xl font-black sm:text-7xl" kgCo2e={result.totalKgCo2e} />
          <p className="mt-3 max-w-2xl text-chalk-muted">
            About {formatKg(result.perPassengerKgCo2e)} per passenger for this trip.
          </p>
        </div>

        <hr className="rough-divider" />

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-sm text-chalk-muted">Fuel used</p>
            <p className="hand-title text-3xl font-black">{roundForDisplay(result.litresConsumed)} L</p>
          </div>
          <div>
            <p className="text-sm text-chalk-muted">Per kilometre</p>
            <p className="hand-title text-3xl font-black">{roundForDisplay(result.perKmKgCo2e)} kg CO₂e</p>
          </div>
          <div>
            <p className="text-sm text-chalk-muted">Uncertainty</p>
            <p className="hand-title text-3xl font-black capitalize">{result.uncertainty}</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-[22px_17px_25px_19px] border-2 border-chalk-green/70 bg-chalk-green/10 p-4">
            <div className="flex items-center gap-3">
              <TreePine aria-hidden="true" className="text-chalk-green" size={25} />
              <h3 className="hand-title text-2xl font-black">Tree time</h3>
            </div>
            <p className="hand-title mt-3 text-4xl font-black">
              {roundForDisplay(result.contextComparisons.treeYears)} tree-years
            </p>
            <p className="mt-2 text-sm text-chalk-muted">
              Like one tree growing for about {roundForDisplay(result.contextComparisons.singleTreeDays)} days,
              using {result.contextComparisons.treeKgCo2ePerYear} kg CO₂e per tree-year.
            </p>
          </article>

          <article className="rounded-[19px_24px_17px_23px] border-2 border-chalk-blue/70 bg-chalk-blue/10 p-4">
            <div className="flex items-center gap-3">
              <CircleDollarSign aria-hidden="true" className="text-chalk-blue" size={25} />
              <h3 className="hand-title text-2xl font-black">Carbon capture cost</h3>
            </div>
            <p className="hand-title mt-3 text-4xl font-black">{carbonCaptureCost}</p>
            <p className="mt-2 text-sm text-chalk-muted">
              At an illustrative ${result.contextComparisons.carbonCaptureUsdPerTonne.toLocaleString()}
              /t CO₂e direct-removal price.
            </p>
          </article>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[22px_17px_25px_19px] border border-chalk-paper/50 p-4">
            <h3 className="hand-title text-2xl font-black">Calculation</h3>
            <p className="mt-2 text-sm text-chalk-muted">{result.formula}</p>
            <dl className="mt-4 grid gap-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt>Distance</dt>
                <dd>{roundForDisplay(result.distanceKm)} km</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Efficiency</dt>
                <dd>{roundForDisplay(result.litresPer100Km)} L/100 km</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Fuel factor</dt>
                <dd>{factor ? `${factor.factor} kg CO₂e/L` : "Missing"}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-[19px_24px_17px_23px] border border-chalk-paper/50 p-4">
            <h3 className="hand-title text-2xl font-black">Factor note</h3>
            {factor ? (
              <dl className="mt-3 grid gap-2 text-sm">
                <div>
                  <dt className="font-bold text-chalk-muted">Source</dt>
                  <dd>{factor.sourceName}</dd>
                </div>
                <div>
                  <dt className="font-bold text-chalk-muted">Year and region</dt>
                  <dd>
                    {factor.year} · {factor.region ?? "Not specified"}
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-chalk-muted">Boundary</dt>
                  <dd>{factor.lifecycleBoundary.replaceAll("_", " ")}</dd>
                </div>
                <div>
                  <dt className="font-bold text-chalk-muted">Methodology</dt>
                  <dd>{factor.methodologyNote}</dd>
                </div>
              </dl>
            ) : (
              <p className="mt-2 text-sm text-chalk-muted">No matching factor was found.</p>
            )}
          </div>
        </div>

        <div>
          <h3 className="hand-title text-2xl font-black">Assumptions</h3>
          <ul className="mt-3 grid gap-2 text-sm text-chalk-muted">
            {assumptions.map((assumption) => (
              <li key={assumption}>• {assumption}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, RotateCcw, Share2 } from "lucide-react";
import {
  distanceUnitOptions,
  efficiencyUnitOptions,
  gasolineCarDefaults,
  gasolineFuelOptions
} from "@/calculators/gasoline-car";
import { ResultCard } from "@/components/ResultCard";
import { calculateGasolineAlternatives, calculateGasolineCarEmissions } from "@/lib/calculations/calculateGasolineCarEmissions";
import { addSavedActivity, createSavedActivityId } from "@/lib/storage/footprintStorage";
import { validateGasolineCarInputs } from "@/lib/validation/gasolineCar";
import { formatKg, roundForDisplay } from "@/lib/format/formatEmission";
import type {
  AlternativeComparison,
  GasolineCarEmissionResult,
  GasolineCarInputs,
  SavedActivity
} from "@/types/emissions";

type FieldErrors = Partial<Record<keyof GasolineCarInputs, string>>;
type CalculationState = {
  result: GasolineCarEmissionResult | null;
  alternatives: AlternativeComparison[];
  errors: FieldErrors;
};

function numberFromSearch(params: URLSearchParams, key: string, fallback: number): number {
  const value = params.get(key);
  if (value === null) {
    return fallback;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function readInitialInputsFromUrl(): GasolineCarInputs {
  if (typeof window === "undefined") {
    return gasolineCarDefaults;
  }

  const params = new URLSearchParams(window.location.search);
  const distanceUnit = params.get("unit") === "mi" ? "mi" : gasolineCarDefaults.distanceUnit;
  const efficiencyUnit =
    params.get("efficiencyUnit") === "mpg_us" ? "mpg_us" : gasolineCarDefaults.efficiencyUnit;
  const fuelFactorId =
    gasolineFuelOptions.find((option) => option.value === params.get("fuel"))?.value ??
    gasolineCarDefaults.fuelFactorId;

  return {
    distance: numberFromSearch(params, "distance", gasolineCarDefaults.distance),
    distanceUnit,
    efficiency: numberFromSearch(params, "efficiency", gasolineCarDefaults.efficiency),
    efficiencyUnit,
    fuelFactorId,
    passengers: numberFromSearch(params, "passengers", gasolineCarDefaults.passengers)
  };
}

function errorsByField(input: GasolineCarInputs): FieldErrors {
  const validation = validateGasolineCarInputs(input);
  if (validation.success) {
    return {};
  }

  return validation.error.issues.reduce<FieldErrors>((errors, issue) => {
    const field = issue.path[0] as keyof GasolineCarInputs | undefined;
    if (field) {
      errors[field] = issue.message;
    }
    return errors;
  }, {});
}

export function GasolineCarCalculator() {
  const [inputs, setInputs] = useState<GasolineCarInputs>(gasolineCarDefaults);
  const [status, setStatus] = useState("");

  useEffect(() => {
    setInputs(readInitialInputsFromUrl());
  }, []);

  const calculation = useMemo<CalculationState>(() => {
    const validation = validateGasolineCarInputs(inputs);
    if (!validation.success) {
      return { result: null, alternatives: [], errors: errorsByField(inputs) };
    }

    try {
      const result = calculateGasolineCarEmissions(validation.data);
      const alternatives = calculateGasolineAlternatives(
        result.totalKgCo2e,
        result.distanceKm,
        validation.data.passengers
      );
      return { result, alternatives, errors: {} };
    } catch (error) {
      return {
        result: null,
        alternatives: [],
        errors: {
          fuelFactorId: error instanceof Error ? error.message : "Unable to calculate this activity."
        } satisfies FieldErrors
      };
    }
  }, [inputs]);

  function updateInput<Key extends keyof GasolineCarInputs>(key: Key, value: GasolineCarInputs[Key]) {
    setStatus("");
    setInputs((current) => ({ ...current, [key]: value }));
  }

  function syncUrl() {
    if (!calculation.result) {
      setStatus("Fix the highlighted fields before sharing this result.");
      return;
    }

    const params = new URLSearchParams({
      distance: String(inputs.distance),
      unit: inputs.distanceUnit,
      efficiency: String(inputs.efficiency),
      efficiencyUnit: inputs.efficiencyUnit,
      fuel: inputs.fuelFactorId,
      passengers: String(inputs.passengers)
    });
    window.history.replaceState(null, "", `/calculator/gasoline-car?${params.toString()}`);
    setStatus("The URL now includes this calculation.");
  }

  function reset() {
    setInputs(gasolineCarDefaults);
    setStatus("Reset to the starter example.");
  }

  function addToFootprint() {
    if (!calculation.result) {
      setStatus("Fix the highlighted fields before adding this activity.");
      return;
    }

    const savedActivity: SavedActivity = {
      id: createSavedActivityId(),
      activitySlug: "gasoline-car",
      activityName: "Gasoline car",
      category: "Transportation",
      inputs: {
        distance: inputs.distance,
        distanceUnit: inputs.distanceUnit,
        efficiency: inputs.efficiency,
        efficiencyUnit: inputs.efficiencyUnit,
        fuelFactorId: inputs.fuelFactorId,
        passengers: inputs.passengers
      },
      totalKgCo2e: calculation.result.totalKgCo2e,
      createdAt: new Date().toISOString(),
      factorId: calculation.result.factorId
    };

    addSavedActivity(savedActivity);
    window.dispatchEvent(new Event("greenworld-footprint-updated"));
    setStatus("Added to your local footprint summary.");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <section className="scribble-panel scribble-paper p-5 sm:p-7" aria-labelledby="calculator-form-heading">
        <div className="mb-6">
          <p className="doodle-chip border-chalk-dark/60 text-chalk-dark">Transportation</p>
          <h1 id="calculator-form-heading" className="hand-title mt-4 text-4xl font-black sm:text-5xl">
            Gasoline car trip
          </h1>
          <p className="mt-3 text-chalk-dark/80">
            Estimate greenhouse gas emissions from fuel burned during a car trip.
          </p>
        </div>

        <form className="grid gap-5" onSubmit={(event) => event.preventDefault()}>
          <div className="grid gap-3 sm:grid-cols-[1fr_150px]">
            <label className="grid gap-2">
              <span className="font-bold">Distance</span>
              <input
                aria-describedby={calculation.errors.distance ? "distance-error" : undefined}
                className="sketch-input on-paper"
                min="0"
                onChange={(event) => updateInput("distance", Number(event.target.value))}
                type="number"
                value={inputs.distance}
              />
              {calculation.errors.distance ? (
                <span className="text-sm font-bold text-[#7f2e25]" id="distance-error">
                  {calculation.errors.distance}
                </span>
              ) : null}
            </label>
            <label className="grid gap-2">
              <span className="font-bold">Unit</span>
              <select
                className="sketch-input on-paper"
                onChange={(event) => updateInput("distanceUnit", event.target.value as GasolineCarInputs["distanceUnit"])}
                value={inputs.distanceUnit}
              >
                {distanceUnitOptions.map((unit) => (
                  <option key={unit.value} value={unit.value}>
                    {unit.shortLabel}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_190px]">
            <label className="grid gap-2">
              <span className="font-bold">Vehicle efficiency</span>
              <input
                aria-describedby={calculation.errors.efficiency ? "efficiency-error" : undefined}
                className="sketch-input on-paper"
                min="0"
                onChange={(event) => updateInput("efficiency", Number(event.target.value))}
                step="0.1"
                type="number"
                value={inputs.efficiency}
              />
              {calculation.errors.efficiency ? (
                <span className="text-sm font-bold text-[#7f2e25]" id="efficiency-error">
                  {calculation.errors.efficiency}
                </span>
              ) : null}
            </label>
            <label className="grid gap-2">
              <span className="font-bold">Efficiency unit</span>
              <select
                className="sketch-input on-paper"
                onChange={(event) =>
                  updateInput("efficiencyUnit", event.target.value as GasolineCarInputs["efficiencyUnit"])
                }
                value={inputs.efficiencyUnit}
              >
                {efficiencyUnitOptions.map((unit) => (
                  <option key={unit.value} value={unit.value}>
                    {unit.shortLabel}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-2">
              <span className="font-bold">Fuel type</span>
              <select
                className="sketch-input on-paper"
                onChange={(event) => updateInput("fuelFactorId", event.target.value)}
                value={inputs.fuelFactorId}
              >
                {gasolineFuelOptions.map((fuel) => (
                  <option key={fuel.value} value={fuel.value}>
                    {fuel.label}
                  </option>
                ))}
              </select>
              {calculation.errors.fuelFactorId ? (
                <span className="text-sm font-bold text-[#7f2e25]">{calculation.errors.fuelFactorId}</span>
              ) : null}
            </label>

            <label className="grid gap-2">
              <span className="font-bold">Passengers</span>
              <input
                aria-describedby={calculation.errors.passengers ? "passengers-error" : undefined}
                className="sketch-input on-paper"
                min="1"
                onChange={(event) => updateInput("passengers", Number(event.target.value))}
                step="1"
                type="number"
                value={inputs.passengers}
              />
              {calculation.errors.passengers ? (
                <span className="text-sm font-bold text-[#7f2e25]" id="passengers-error">
                  {calculation.errors.passengers}
                </span>
              ) : null}
            </label>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button className="sketch-button" onClick={syncUrl} type="button">
              <Share2 aria-hidden="true" size={18} />
              Calculate
            </button>
            <button className="sketch-button subtle" onClick={addToFootprint} type="button">
              <Plus aria-hidden="true" size={18} />
              Add to footprint
            </button>
            <button className="sketch-button subtle" onClick={reset} type="button">
              <RotateCcw aria-hidden="true" size={18} />
              Reset
            </button>
          </div>

          {status ? <p className="font-bold text-chalk-dark" role="status">{status}</p> : null}
        </form>
      </section>

      <div className="grid gap-6">
        {calculation.result ? (
          <ResultCard result={calculation.result} />
        ) : (
          <section className="scribble-panel p-6">
            <h2 className="hand-title text-3xl font-black">Estimated result</h2>
            <p className="mt-3 text-chalk-muted">Valid inputs will calculate automatically.</p>
          </section>
        )}

        {calculation.result ? (
          <section className="scribble-panel p-5 sm:p-7" aria-labelledby="alternatives-heading">
            <h2 id="alternatives-heading" className="hand-title text-3xl font-black">
              Lower-emission comparisons
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {calculation.alternatives.map((alternative) => {
                const lower = alternative.absoluteDifferenceKgCo2e < 0;
                return (
                  <article
                    className="contribution-card p-4"
                    key={alternative.id}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="hand-title text-2xl font-black">{alternative.label}</h3>
                      <span className="text-right text-sm font-bold text-chalk-yellow">
                        {alternative.percentDifference === null
                          ? "Comparison"
                          : `${Math.abs(roundForDisplay(alternative.percentDifference))}% ${lower ? "lower" : "higher"}`}
                      </span>
                    </div>
                    <p className="mt-2 text-2xl font-black">{formatKg(alternative.totalKgCo2e)}</p>
                    <p className="mt-2 text-sm text-chalk-muted">{alternative.assumptions[0]}</p>
                    {alternative.usedPlaceholderFactor ? (
                      <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-chalk-yellow">
                        Placeholder factor
                      </p>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}

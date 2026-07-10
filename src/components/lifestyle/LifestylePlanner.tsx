"use client";

import { useMemo, useState } from "react";
import {
  Bike,
  Bus,
  CarFront,
  CircleDollarSign,
  Flame,
  Home,
  Plane,
  Salad,
  Shirt,
  Train,
  TreePine
} from "lucide-react";
import {
  commuteModeOptions,
  foodPatternOptions,
  lifestyleDefaults
} from "@/calculators/lifestyle-profile";
import { calculateLifestyleProfile } from "@/lib/calculations/calculateLifestyleProfile";
import { formatKg, roundForDisplay } from "@/lib/format/formatEmission";
import type { CommuteMode, FoodPattern, LifestyleContribution, LifestyleInputs } from "@/types/lifestyle";

const commuteIcons: Record<CommuteMode, typeof CarFront> = {
  car: CarFront,
  bus: Bus,
  train: Train,
  bike_walk: Bike,
  remote: Home
};

const contributionIcons: Record<string, typeof CarFront> = {
  "daily-travel": CarFront,
  "daily-food": Salad,
  "monthly-purchases": Shirt,
  "yearly-home-energy": Flame,
  "yearly-flights": Plane
};

function updateNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

interface SliderProps {
  label: string;
  max: number;
  min?: number;
  onChange: (value: number) => void;
  step?: number;
  suffix?: string;
  value: number;
}

function SketchSlider({ label, max, min = 0, onChange, step = 1, suffix = "", value }: SliderProps) {
  return (
    <label className="grid gap-2">
      <span className="flex items-center justify-between gap-3 font-bold">
        <span>{label}</span>
        <span className="hand-title text-2xl">{roundForDisplay(value)}{suffix}</span>
      </span>
      <input
        aria-label={label}
        className="chalk-range"
        max={max}
        min={min}
        onChange={(event) => onChange(updateNumber(event.target.value))}
        step={step}
        type="range"
        value={value}
      />
    </label>
  );
}

function SegmentedButton({
  active,
  children,
  onClick
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      className={`segment-button px-3 py-2 text-left font-bold ${
        active
          ? "segment-button-active"
          : "bg-white/70 text-chalk-dark hover:bg-white"
      }`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function ContributionCard({
  contribution,
  maxAnnualKg
}: {
  contribution: LifestyleContribution;
  maxAnnualKg: number;
}) {
  const Icon = contributionIcons[contribution.id] ?? CarFront;
  const width = maxAnnualKg === 0 ? 0 : Math.max(3, (contribution.annualKgCo2e / maxAnnualKg) * 100);

  return (
    <article className="contribution-card p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="icon-tile h-11 w-11 shrink-0 rounded-[14px]">
            <Icon aria-hidden="true" size={22} />
          </span>
          <div>
            <p className="text-sm font-bold capitalize text-chalk-dark/70">{contribution.cadence}</p>
            <h3 className="hand-title text-2xl font-black">{contribution.label}</h3>
          </div>
        </div>
        <p className="hand-title shrink-0 text-right text-2xl font-black">
          {formatKg(contribution.annualKgCo2e)}
        </p>
      </div>
      <div className="mt-4 h-4 rounded-full border border-chalk-dark/55 bg-chalk-dark/10 p-0.5">
        <div
          key={contribution.annualKgCo2e}
          className="animated-bar h-full rounded-full bg-chalk-green"
          style={{ "--bar-width": `${width}%` } as React.CSSProperties}
        />
      </div>
      <p className="mt-3 text-sm text-chalk-dark/80">{contribution.explanation}</p>
    </article>
  );
}

export function LifestylePlanner() {
  const [inputs, setInputs] = useState<LifestyleInputs>(lifestyleDefaults);
  const estimate = useMemo(() => calculateLifestyleProfile(inputs), [inputs]);
  const maxContribution = Math.max(...estimate.contributions.map((item) => item.annualKgCo2e), 0);
  const carbonCaptureCost = new Intl.NumberFormat("en-US", {
    currency: "USD",
    maximumFractionDigits: 0,
    style: "currency"
  }).format(estimate.contextComparisons.carbonCaptureCostUsd);

  function updateInput<Key extends keyof LifestyleInputs>(key: Key, value: LifestyleInputs[Key]) {
    setInputs((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="planner-shell grid gap-8 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      <section className="scribble-panel scribble-paper p-5 sm:p-7" aria-labelledby="lifestyle-heading">
        <p className="doodle-chip border-chalk-dark/60 text-chalk-dark">Daily + yearly profile</p>
        <h1 id="lifestyle-heading" className="hand-title mt-4 text-4xl font-black sm:text-5xl">
          Describe your normal life
        </h1>
        <p className="mt-3 text-chalk-dark/80">
          Build one estimate from daily habits, home energy seasons, purchases, and flights.
        </p>

        <div className="mt-7 grid gap-6">
          <section className="control-section p-4">
            <div className="flex items-center gap-3">
              <CarFront aria-hidden="true" size={24} />
              <h2 className="hand-title text-3xl font-black">Daily travel</h2>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(Object.keys(commuteModeOptions) as CommuteMode[]).map((mode) => {
                const Icon = commuteIcons[mode];
                return (
                  <SegmentedButton
                    active={inputs.commuteMode === mode}
                    key={mode}
                    onClick={() => updateInput("commuteMode", mode)}
                  >
                    <span className="flex items-center gap-2">
                      <Icon aria-hidden="true" size={18} />
                      {commuteModeOptions[mode].label}
                    </span>
                  </SegmentedButton>
                );
              })}
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <SketchSlider
                label="Travel distance each day"
                max={120}
                onChange={(value) => updateInput("travelKmPerDay", value)}
                suffix=" km"
                value={inputs.travelKmPerDay}
              />
              <SketchSlider
                label="Travel days each week"
                max={7}
                onChange={(value) => updateInput("travelDaysPerWeek", value)}
                value={inputs.travelDaysPerWeek}
              />
            </div>
          </section>

          <section className="control-section p-4">
            <div className="flex items-center gap-3">
              <Salad aria-hidden="true" size={24} />
              <h2 className="hand-title text-3xl font-black">Food</h2>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {(Object.keys(foodPatternOptions) as FoodPattern[]).map((pattern) => (
                <SegmentedButton
                  active={inputs.foodPattern === pattern}
                  key={pattern}
                  onClick={() => updateInput("foodPattern", pattern)}
                >
                  {foodPatternOptions[pattern].label}
                </SegmentedButton>
              ))}
            </div>
          </section>

          <section className="control-section p-4">
            <div className="flex items-center gap-3">
              <Shirt aria-hidden="true" size={24} />
              <h2 className="hand-title text-3xl font-black">Purchases</h2>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              <SketchSlider
                label="General purchases each month"
                max={30}
                onChange={(value) => updateInput("monthlyPurchases", value)}
                value={inputs.monthlyPurchases}
              />
              <SketchSlider
                label="Parcel deliveries each month"
                max={30}
                onChange={(value) => updateInput("monthlyDeliveries", value)}
                value={inputs.monthlyDeliveries}
              />
              <SketchSlider
                label="Clothing items each year"
                max={80}
                onChange={(value) => updateInput("clothingItemsPerYear", value)}
                value={inputs.clothingItemsPerYear}
              />
            </div>
          </section>

          <section className="control-section p-4">
            <div className="flex items-center gap-3">
              <Home aria-hidden="true" size={24} />
              <h2 className="hand-title text-3xl font-black">Home and seasons</h2>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              <SketchSlider
                label="Home size"
                max={6000}
                min={300}
                onChange={(value) => updateInput("homeSizeSqFt", value)}
                step={50}
                suffix=" sq ft"
                value={inputs.homeSizeSqFt}
              />
              <SketchSlider
                label="Gas heating months"
                max={12}
                onChange={(value) => updateInput("gasHeatingMonths", value)}
                value={inputs.gasHeatingMonths}
              />
              <SketchSlider
                label="Air conditioning months"
                max={12}
                onChange={(value) => updateInput("airConditioningMonths", value)}
                value={inputs.airConditioningMonths}
              />
            </div>
          </section>

          <section className="control-section p-4">
            <div className="flex items-center gap-3">
              <Plane aria-hidden="true" size={24} />
              <h2 className="hand-title text-3xl font-black">Flights each year</h2>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              <SketchSlider
                label="Short round trips"
                max={20}
                onChange={(value) => updateInput("shortFlightsPerYear", value)}
                value={inputs.shortFlightsPerYear}
              />
              <SketchSlider
                label="Medium round trips"
                max={20}
                onChange={(value) => updateInput("mediumFlightsPerYear", value)}
                value={inputs.mediumFlightsPerYear}
              />
              <SketchSlider
                label="Long round trips"
                max={20}
                onChange={(value) => updateInput("longFlightsPerYear", value)}
                value={inputs.longFlightsPerYear}
              />
            </div>
          </section>
        </div>
      </section>

      <aside className="grid gap-6 content-start">
        <section className="scribble-panel result-glow p-5 sm:p-7" aria-labelledby="profile-result-heading">
          <div className="lifestyle-orbit" aria-hidden="true">
            {estimate.contributions.map((item, index) => {
              const Icon = contributionIcons[item.id] ?? CarFront;
              return (
                <span className={`orbit-dot orbit-dot-${index + 1}`} key={item.id}>
                  <Icon size={20} />
                </span>
              );
            })}
          </div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-chalk-muted">
            Estimated yearly footprint
          </p>
          <h2 key={estimate.totalAnnualKgCo2e} id="profile-result-heading" className="metric-pop hand-title mt-3 text-6xl font-black sm:text-7xl">
            {formatKg(estimate.totalAnnualKgCo2e)}
          </h2>
          <p className="mt-3 text-chalk-muted">
            About {formatKg(estimate.averageDailyKgCo2e)} per day. The biggest piece is{" "}
            <strong className="text-chalk-paper">{estimate.topContribution?.label.toLowerCase()}</strong>.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[22px_17px_25px_19px] border-2 border-chalk-green/70 bg-chalk-green/10 p-4">
              <TreePine aria-hidden="true" className="text-chalk-green" size={26} />
              <p className="hand-title mt-3 text-3xl font-black">
                {roundForDisplay(estimate.contextComparisons.treeYears)} tree-years
              </p>
              <p className="mt-2 text-sm text-chalk-muted">
                Using {estimate.contextComparisons.treeKgCo2ePerYear} kg CO₂e per tree-year.
              </p>
            </div>
            <div className="rounded-[19px_24px_17px_23px] border-2 border-chalk-blue/70 bg-chalk-blue/10 p-4">
              <CircleDollarSign aria-hidden="true" className="text-chalk-blue" size={26} />
              <p className="hand-title mt-3 text-3xl font-black">{carbonCaptureCost}</p>
              <p className="mt-2 text-sm text-chalk-muted">
                At ${estimate.contextComparisons.carbonCaptureUsdPerTonne}/t CO₂e direct removal.
              </p>
            </div>
          </div>
        </section>

        <section className="scribble-panel scribble-paper p-5 sm:p-7" aria-labelledby="activity-breakdown-heading">
          <h2 id="activity-breakdown-heading" className="hand-title text-4xl font-black">
            Activity by activity
          </h2>
          <div className="mt-5 grid gap-4">
            {estimate.contributions.map((contribution) => (
              <ContributionCard
                contribution={contribution}
                key={contribution.id}
                maxAnnualKg={maxContribution}
              />
            ))}
          </div>
        </section>

        <section className="scribble-panel p-5" aria-labelledby="profile-assumptions-heading">
          <h2 id="profile-assumptions-heading" className="hand-title text-3xl font-black">
            Estimate notes
          </h2>
          <ul className="mt-3 grid gap-2 text-sm text-chalk-muted">
            {[...estimate.assumptions, ...estimate.contextComparisons.assumptions].map((assumption) => (
              <li key={assumption}>• {assumption}</li>
            ))}
          </ul>
        </section>
      </aside>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import {
  BarChart3,
  Bolt,
  CalendarDays,
  Check,
  Flame,
  Gauge,
  Home,
  Info,
  Leaf,
  MapPin,
  ReceiptText,
  Snowflake,
  ThermometerSnowflake
} from "lucide-react";
import {
  cityProfiles,
  FACTOR_SOURCE_URL,
  HEATING_LOAD_SOURCE_URL,
  heatingSystems,
  homeHeatingDefaults,
  homeTypes,
  LIFECYCLE_SOURCE_URL,
  provinces,
  utilityUnitLabels
} from "@/calculators/canadian-home-heating";
import { calculateCanadianHomeHeating } from "@/lib/calculations/calculateCanadianHomeHeating";
import { roundForDisplay } from "@/lib/format/formatEmission";
import type {
  AreaUnit,
  CanadianCity,
  HeatingCalculatorMode,
  HeatingSystem,
  HomeHeatingInputs,
  HomeType,
  ProvinceCode,
  UtilityUnit
} from "@/types/home-heating";

const areaShortcuts = [
  { label: "Under 1,000 ft²", value: 850 },
  { label: "1,000–1,500 ft²", value: 1250 },
  { label: "1,500–2,000 ft²", value: 1750 },
  { label: "2,000–2,500 ft²", value: 2250 },
  { label: "Over 2,500 ft²", value: 2800 }
];

function formatHeatingEmission(kg: number): string {
  if (kg >= 1000) return `${roundForDisplay(kg / 1000).toLocaleString()} tonnes CO₂e`;
  return `${roundForDisplay(kg).toLocaleString()} kg CO₂e`;
}

function SelectField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-extrabold text-chalk-dark/75">{label}</span>
      {children}
    </label>
  );
}

function ModeButton({
  active,
  description,
  icon: Icon,
  label,
  onClick,
  recommended
}: {
  active: boolean;
  description: string;
  icon: typeof Gauge;
  label: string;
  onClick: () => void;
  recommended?: boolean;
}) {
  return (
    <button
      aria-pressed={active}
      className={`heating-mode-card ${active ? "heating-mode-card-active" : ""}`}
      onClick={onClick}
      type="button"
    >
      <span className="icon-tile"><Icon aria-hidden="true" size={24} /></span>
      <span className="min-w-0 text-left">
        <span className="flex flex-wrap items-center gap-2 text-lg font-black">
          {label}
          {recommended ? <span className="recommended-pill">Recommended</span> : null}
        </span>
        <span className="mt-1 block text-sm text-chalk-dark/65">{description}</span>
      </span>
      <span className="mode-check" aria-hidden="true">{active ? <Check size={16} /> : null}</span>
    </button>
  );
}

export function CanadianHomeHeatingCalculator() {
  const [inputs, setInputs] = useState<HomeHeatingInputs>(homeHeatingDefaults);
  const result = useMemo(() => calculateCanadianHomeHeating(inputs), [inputs]);
  const availableUnits = heatingSystems[inputs.heatingSystem].utilityUnits;

  function update<Key extends keyof HomeHeatingInputs>(key: Key, value: HomeHeatingInputs[Key]) {
    setInputs((current) => ({ ...current, [key]: value }));
  }

  function setMode(mode: HeatingCalculatorMode) {
    update("mode", mode);
  }

  function setCity(city: CanadianCity) {
    const profile = cityProfiles[city];
    setInputs((current) => ({ ...current, city, province: profile.province ?? current.province }));
  }

  function setHeatingSystem(system: HeatingSystem) {
    setInputs((current) => ({
      ...current,
      heatingSystem: system,
      utilityUnit: heatingSystems[system].utilityUnits[0]
    }));
  }

  function setAreaShortcut(squareFeet: number) {
    setInputs((current) => ({ ...current, areaUnit: "sqft", floorArea: squareFeet }));
  }

  const comparisonMax = Math.max(...result.comparisons.map((item) => item.kgCo2e), 1);

  return (
    <div className="grid gap-8">
      <section className="heating-hero scribble-panel">
        <div className="relative z-10 max-w-3xl">
          <p className="doodle-chip border-white/20 bg-white/10 text-white">
            <Snowflake aria-hidden="true" size={15} /> Canada · Winter heating
          </p>
          <h1 className="hand-title mt-5 text-4xl font-black leading-[1.03] text-white sm:text-6xl">
            How much does it take to keep your home warm?
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/75">
            Estimate winter greenhouse gas emissions, then compare natural gas, electric heat, and a cold-climate heat pump in your province.
          </p>
        </div>
        <div className="heating-weather" aria-hidden="true">
          <ThermometerSnowflake size={54} />
          <span>−12°</span>
        </div>
      </section>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1.08fr)_minmax(380px,0.92fr)]">
        <section className="grid content-start gap-6">
          <div className="grid gap-3 md:grid-cols-2" aria-label="Calculation mode">
            <ModeButton
              active={inputs.mode === "quick"}
              description="A guided estimate based on your city, home type, size, and heating system."
              icon={Gauge}
              label="Quick Estimate"
              onClick={() => setMode("quick")}
            />
            <ModeButton
              active={inputs.mode === "utility"}
              description="Use actual winter energy consumption from your utility bill."
              icon={ReceiptText}
              label="Utility Bill"
              onClick={() => setMode("utility")}
              recommended
            />
          </div>

          <section className="scribble-panel scribble-paper p-5 sm:p-7" aria-labelledby="location-heading">
            <div className="flex items-center gap-3">
              <span className="icon-tile"><MapPin aria-hidden="true" size={22} /></span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-chalk-dark/50">Step 1</p>
                <h2 className="hand-title text-2xl font-black" id="location-heading">Location</h2>
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <SelectField label="Province or territory">
                <select
                  className="sketch-input on-paper"
                  onChange={(event) => update("province", event.target.value as ProvinceCode)}
                  value={inputs.province}
                >
                  {(Object.keys(provinces) as ProvinceCode[]).map((code) => (
                    <option key={code} value={code}>{provinces[code].name}</option>
                  ))}
                </select>
              </SelectField>
              <SelectField label="City or climate region">
                <select
                  className="sketch-input on-paper"
                  onChange={(event) => setCity(event.target.value as CanadianCity)}
                  value={inputs.city}
                >
                  {(Object.keys(cityProfiles) as CanadianCity[]).map((city) => (
                    <option key={city} value={city}>{cityProfiles[city].name}</option>
                  ))}
                </select>
              </SelectField>
            </div>
            <p className="mt-4 flex items-start gap-2 text-sm text-chalk-dark/60">
              <Info aria-hidden="true" className="mt-0.5 shrink-0" size={16} />
              Province selects the 2026 energy factor. City shapes heating demand in Quick Estimate mode.
            </p>
          </section>

          {inputs.mode === "quick" ? (
            <section className="scribble-panel scribble-paper p-5 sm:p-7" aria-labelledby="home-heading">
              <div className="flex items-center gap-3">
                <span className="icon-tile"><Home aria-hidden="true" size={22} /></span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-chalk-dark/50">Step 2</p>
                  <h2 className="hand-title text-2xl font-black" id="home-heading">Your home</h2>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <SelectField label="Home type">
                  <select
                    className="sketch-input on-paper"
                    onChange={(event) => update("homeType", event.target.value as HomeType)}
                    value={inputs.homeType}
                  >
                    {(Object.keys(homeTypes) as HomeType[]).map((type) => (
                      <option key={type} value={type}>{homeTypes[type].label}</option>
                    ))}
                  </select>
                </SelectField>
                <SelectField label="Heated floor area">
                  <div className="grid grid-cols-[1fr_auto] gap-2">
                    <input
                      className="sketch-input on-paper"
                      min="1"
                      onChange={(event) => update("floorArea", Number(event.target.value))}
                      type="number"
                      value={inputs.floorArea}
                    />
                    <select
                      aria-label="Floor area unit"
                      className="sketch-input on-paper w-[92px]"
                      onChange={(event) => update("areaUnit", event.target.value as AreaUnit)}
                      value={inputs.areaUnit}
                    >
                      <option value="sqft">ft²</option>
                      <option value="sqm">m²</option>
                    </select>
                  </div>
                </SelectField>
              </div>
              <div className="mt-4 flex flex-wrap gap-2" aria-label="Common home sizes">
                {areaShortcuts.map((shortcut) => (
                  <button className="size-shortcut" key={shortcut.label} onClick={() => setAreaShortcut(shortcut.value)} type="button">
                    {shortcut.label}
                  </button>
                ))}
                <span className="size-shortcut size-shortcut-static">Enter exact size above</span>
              </div>
            </section>
          ) : (
            <section className="scribble-panel scribble-paper p-5 sm:p-7" aria-labelledby="bill-heading">
              <div className="flex items-center gap-3">
                <span className="icon-tile"><ReceiptText aria-hidden="true" size={22} /></span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-chalk-dark/50">Step 2</p>
                  <h2 className="hand-title text-2xl font-black" id="bill-heading">Winter utility use</h2>
                </div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <SelectField label="Actual energy consumption">
                  <div className="grid grid-cols-[1fr_auto] gap-2">
                    <input
                      className="sketch-input on-paper"
                      min="0"
                      onChange={(event) => update("utilityConsumption", Number(event.target.value))}
                      type="number"
                      value={inputs.utilityConsumption}
                    />
                    <select
                      aria-label="Energy consumption unit"
                      className="sketch-input on-paper w-[105px]"
                      onChange={(event) => update("utilityUnit", event.target.value as UtilityUnit)}
                      value={inputs.utilityUnit}
                    >
                      {availableUnits.map((unit) => <option key={unit} value={unit}>{utilityUnitLabels[unit]}</option>)}
                    </select>
                  </div>
                </SelectField>
                <SelectField label="Billing period">
                  <div className="relative">
                    <input
                      className="sketch-input on-paper pr-20"
                      max="12"
                      min="0.25"
                      onChange={(event) => update("billingMonths", Number(event.target.value))}
                      step="0.25"
                      type="number"
                      value={inputs.billingMonths}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold text-chalk-dark/50">months</span>
                  </div>
                </SelectField>
                <SelectField label="Heated floor area">
                  <div className="grid grid-cols-[1fr_auto] gap-2">
                    <input
                      className="sketch-input on-paper"
                      min="1"
                      onChange={(event) => update("floorArea", Number(event.target.value))}
                      type="number"
                      value={inputs.floorArea}
                    />
                    <select
                      aria-label="Floor area unit"
                      className="sketch-input on-paper w-[92px]"
                      onChange={(event) => update("areaUnit", event.target.value as AreaUnit)}
                      value={inputs.areaUnit}
                    >
                      <option value="sqft">ft²</option>
                      <option value="sqm">m²</option>
                    </select>
                  </div>
                </SelectField>
              </div>
            </section>
          )}

          <section className="scribble-panel scribble-paper p-5 sm:p-7" aria-labelledby="system-heading">
            <div className="flex items-center gap-3">
              <span className="icon-tile"><Flame aria-hidden="true" size={22} /></span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-chalk-dark/50">Step 3</p>
                <h2 className="hand-title text-2xl font-black" id="system-heading">Heating system</h2>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {(Object.keys(heatingSystems) as HeatingSystem[]).map((system) => (
                <button
                  aria-pressed={inputs.heatingSystem === system}
                  className={`heating-system-button ${inputs.heatingSystem === system ? "heating-system-button-active" : ""}`}
                  key={system}
                  onClick={() => setHeatingSystem(system)}
                  type="button"
                >
                  {system.includes("electric") || system === "heat-pump" ? <Bolt size={18} /> : <Flame size={18} />}
                  {heatingSystems[system].label}
                </button>
              ))}
            </div>
            <label className="lifecycle-toggle mt-5">
              <input
                checked={inputs.includeLifecycle}
                onChange={(event) => update("includeLifecycle", event.target.checked)}
                type="checkbox"
              />
              <span>
                <strong>Include estimated lifecycle emissions</strong>
                <small>Add an illustrative upstream estimate for fuel production and energy infrastructure.</small>
              </span>
            </label>
          </section>
        </section>

        <aside className="grid content-start gap-6 xl:sticky xl:top-28 xl:self-start">
          <section className="scribble-panel heating-result p-5 sm:p-7" aria-labelledby="heating-result-heading">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-white/60">
                  Total winter greenhouse gas emissions
                </p>
                <h2 className="sr-only" id="heating-result-heading">Winter heating result</h2>
              </div>
              <span className="result-snow"><Snowflake aria-hidden="true" size={24} /></span>
            </div>
            <p key={result.reportedKgCo2e} className="metric-pop hand-title mt-4 text-5xl font-black leading-none text-white sm:text-6xl">
              {formatHeatingEmission(result.reportedKgCo2e)}
            </p>
            <p className="mt-4 text-sm text-white/70">
              {inputs.mode === "utility" ? "Based on the energy use you entered." : `Estimated for a ${homeTypes[inputs.homeType].label.toLowerCase()} in ${cityProfiles[inputs.city].name}.`}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="result-metric">
                <CalendarDays aria-hidden="true" size={18} />
                <strong>{formatHeatingEmission(result.monthlyKgCo2e)}</strong>
                <span>per month</span>
              </div>
              <div className="result-metric">
                <Snowflake aria-hidden="true" size={18} />
                <strong>{formatHeatingEmission(result.dailyKgCo2e)}</strong>
                <span>per winter day</span>
              </div>
              <div className="result-metric">
                <Home aria-hidden="true" size={18} />
                <strong>{roundForDisplay(result.perSquareFootKgCo2e)} kg CO₂e</strong>
                <span>per ft²</span>
              </div>
              <div className="result-metric">
                <Bolt aria-hidden="true" size={18} />
                <strong>{roundForDisplay(result.energyAmount).toLocaleString()} {result.energyUnit}</strong>
                <span>estimated energy use</span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-white/65">Operational emissions</span>
                <strong>{formatHeatingEmission(result.operationalKgCo2e)}</strong>
              </div>
              {inputs.includeLifecycle ? (
                <div className="mt-2 flex items-center justify-between gap-3 text-sm">
                  <span className="text-white/65">Estimated lifecycle addition</span>
                  <strong>+ {formatHeatingEmission(result.lifecycleAdditionalKgCo2e)}</strong>
                </div>
              ) : null}
            </div>
          </section>

          <section className="scribble-panel scribble-paper p-5 sm:p-7" aria-labelledby="comparison-heading">
            <div className="flex items-center gap-3">
              <span className="icon-tile"><BarChart3 aria-hidden="true" size={22} /></span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-chalk-dark/50">Same amount of heat</p>
                <h2 className="hand-title text-2xl font-black" id="comparison-heading">Heating alternatives</h2>
              </div>
            </div>
            <div className="mt-5 grid gap-4">
              {result.comparisons.map((comparison) => {
                const width = Math.max(2, comparison.kgCo2e / comparisonMax * 100);
                const isCurrent = comparison.system === inputs.heatingSystem;
                return (
                  <article className="heating-comparison" key={comparison.system}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-black">{comparison.label}</h3>
                        <p className="text-xs text-chalk-dark/55">{roundForDisplay(comparison.energyAmount).toLocaleString()} {comparison.energyUnit}</p>
                      </div>
                      <div className="text-right">
                        <strong>{formatHeatingEmission(comparison.kgCo2e)}</strong>
                        <p className={`text-xs font-bold ${comparison.differencePercent <= 0 ? "text-[#18885d]" : "text-[#b45443]"}`}>
                          {isCurrent ? "Current system" : `${Math.abs(roundForDisplay(comparison.differencePercent))}% ${comparison.differencePercent < 0 ? "lower" : "higher"}`}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-chalk-dark/10">
                      <div className="comparison-bar h-full rounded-full" style={{ width: `${width}%` }} />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <details className="scribble-panel scribble-paper p-5">
            <summary className="cursor-pointer font-black">Method, factors, and limitations</summary>
            <div className="mt-4 grid gap-3 text-sm text-chalk-dark/65">
              <p><strong className="text-chalk-dark">2026 factor:</strong> {result.factorDescription}.</p>
              {result.assumptions.map((assumption) => <p key={assumption}>• {assumption}</p>)}
              <div className="mt-2 flex flex-wrap gap-3">
                <a className="source-link" href={FACTOR_SOURCE_URL} rel="noreferrer" target="_blank">Federal emission factors</a>
                <a className="source-link" href={HEATING_LOAD_SOURCE_URL} rel="noreferrer" target="_blank">NRCan heating loads</a>
                <a className="source-link" href={LIFECYCLE_SOURCE_URL} rel="noreferrer" target="_blank">Fuel lifecycle method</a>
              </div>
            </div>
          </details>
        </aside>
      </div>
    </div>
  );
}

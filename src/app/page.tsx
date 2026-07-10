import Link from "next/link";
import { ArrowRight, Bike, Bus, CalendarDays, CarFront, Factory, Home, Plane, Salad, Shirt } from "lucide-react";
import { activityDefinitions } from "@/data/activities";

const categoryCards = [
  { label: "Transportation", icon: CarFront, href: "/calculator/gasoline-car", note: "Car trips first" },
  { label: "Flights", icon: Plane, href: "/activities", note: "Airport model planned" },
  { label: "Home energy", icon: Home, href: "/calculator/canadian-home-heating", note: "Canadian winter calculator" },
  { label: "Food", icon: Salad, href: "/activities", note: "Lifecycle factors next" },
  { label: "Purchases", icon: Shirt, href: "/activities", note: "Broad estimates next" }
];

const comparisonCards = [
  { label: "City bus", icon: Bus, text: "Compare passenger-kilometre estimates for the same trip distance." },
  { label: "Bicycle", icon: Bike, text: "Show near-zero direct emissions without hiding lifecycle assumptions." },
  { label: "Source notes", icon: Factory, text: "Keep each estimate tied to a factor, year, boundary, and uncertainty level." }
];

export default function HomePage() {
  const readyCount = activityDefinitions.filter((activity) => activity.calculatorReady).length;

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-8 sm:px-8">
      <section className="grid min-h-[calc(100vh-120px)] content-center gap-8 lg:grid-cols-[minmax(0,1fr)_430px] lg:items-center">
        <div className="hero-copy">
          <p className="doodle-chip">CO₂e activity calculator</p>
          <h1 className="hand-title mt-6 max-w-4xl text-5xl font-black leading-[1.02] sm:text-7xl">
            See your everyday impact. <span className="gradient-word">Shape what happens next.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-chalk-muted">
            CO₂e combines the warming impact of different greenhouse gases into one comparable unit.
            Every result is an estimate shaped by assumptions, geography, technology, and data quality.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="sketch-button" href="/daily-yearly">
              Describe your day and year
              <ArrowRight aria-hidden="true" size={19} />
            </Link>
            <Link className="sketch-button secondary" href="/calculator/gasoline-car">
              One car trip
            </Link>
            <Link className="sketch-button secondary" href="/methodology">
              Methodology
            </Link>
          </div>
        </div>

        <aside className="scribble-panel impact-preview p-6 sm:p-8" aria-label="Calculator progress">
          <p className="pulse-status text-sm font-bold uppercase tracking-[0.18em] text-chalk-muted">Live impact model</p>
          <p className="hand-title mt-2 text-6xl font-black">
            {readyCount}/{activityDefinitions.length}
          </p>
          <p className="mt-2 text-chalk-muted">focused calculators, plus one complete lifestyle view</p>
          <hr className="rough-divider my-5" />
          <div className="flex items-start gap-3">
            <CalendarDays aria-hidden="true" className="mt-1 text-chalk-yellow" size={24} />
            <p className="text-sm text-chalk-muted">
              The guided profile combines daily travel, food, purchases, home seasons, and flights into one yearly view.
            </p>
          </div>
        </aside>
      </section>

      <section aria-labelledby="category-heading">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="doodle-chip">Categories</p>
            <h2 id="category-heading" className="hand-title mt-3 text-4xl font-black">
              Pick a starting point
            </h2>
          </div>
          <Link className="sketch-button secondary" href="/activities">
            Browse all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {categoryCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                className="scribble-panel category-card min-h-[210px] p-5 no-underline"
                href={card.href}
                key={card.label}
              >
                <span className="icon-tile"><Icon aria-hidden="true" size={25} strokeWidth={2.2} /></span>
                <h3 className="hand-title mt-8 text-3xl font-black">{card.label}</h3>
                <p className="mt-2 text-sm text-chalk-muted">{card.note}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="method-heading">
        <div>
          <p className="doodle-chip">Method</p>
          <h2 id="method-heading" className="hand-title mt-3 text-4xl font-black">
            Transparent by default
          </h2>
          <p className="mt-4 text-chalk-muted">
            Each calculator keeps constants outside the interface, shows its formula, and labels placeholder data.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {comparisonCards.map((card) => {
            const Icon = card.icon;
            return (
              <article className="scribble-panel category-card p-5" key={card.label}>
                <span className="icon-tile"><Icon aria-hidden="true" size={23} /></span>
                <h3 className="hand-title mt-5 text-2xl font-black">{card.label}</h3>
                <p className="mt-2 text-sm text-chalk-muted">{card.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

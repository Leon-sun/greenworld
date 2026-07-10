import Link from "next/link";
import { notFound } from "next/navigation";
import { GasolineCarCalculator } from "@/components/calculator/GasolineCarCalculator";
import { CanadianHomeHeatingCalculator } from "@/components/calculator/CanadianHomeHeatingCalculator";
import { activityDefinitions, getActivityBySlug } from "@/data/activities";

export function generateStaticParams() {
  return activityDefinitions.map((activity) => ({ activitySlug: activity.slug }));
}

export default async function CalculatorPage({
  params
}: {
  params: Promise<{ activitySlug: string }>;
}) {
  const { activitySlug } = await params;
  const activity = getActivityBySlug(activitySlug);

  if (!activity) {
    notFound();
  }

  if (activitySlug !== "gasoline-car" && activitySlug !== "canadian-home-heating") {
    return (
      <main className="mx-auto w-full max-w-4xl px-5 pb-16 pt-8 sm:px-8">
        <section className="scribble-panel scribble-paper p-6 sm:p-8">
          <p className="doodle-chip border-chalk-dark/60 text-chalk-dark">{activity.category}</p>
          <h1 className="hand-title mt-5 text-5xl font-black">{activity.name}</h1>
          <p className="mt-4 text-chalk-dark/80">
            This calculator has a data model entry and documented inputs, but the MVP implementation starts with gasoline-car calculations.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="sketch-button subtle" href="/activities">
              Back to activities
            </Link>
            <Link className="sketch-button subtle" href="/methodology">
              Methodology
            </Link>
          </div>
        </section>
      </main>
    );
  }

  if (activitySlug === "canadian-home-heating") {
    return (
      <main className="mx-auto w-full max-w-7xl px-5 pb-16 pt-8 sm:px-8">
        <CanadianHomeHeatingCalculator />
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-16 pt-8 sm:px-8">
      <GasolineCarCalculator />
    </main>
  );
}

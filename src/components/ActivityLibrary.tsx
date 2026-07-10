"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CalendarDays, Search, SlidersHorizontal } from "lucide-react";
import { activityCategories, activityDefinitions } from "@/data/activities";

export function ActivityLibrary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filteredActivities = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return activityDefinitions.filter((activity) => {
      const matchesCategory = category === "All" || activity.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        activity.name.toLowerCase().includes(normalizedQuery) ||
        activity.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <section className="scribble-panel scribble-paper p-5 sm:p-7" aria-labelledby="library-heading">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="doodle-chip border-chalk-dark/60 text-chalk-dark">Activity library</p>
          <h1 id="library-heading" className="hand-title mt-4 text-4xl font-black sm:text-5xl">
            Browse activities
          </h1>
        </div>
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px] md:w-[520px]">
          <label className="grid gap-2">
            <span className="flex items-center gap-2 font-bold">
              <Search aria-hidden="true" size={18} />
              Search
            </span>
            <input
              className="sketch-input on-paper"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Car, food, electricity"
              type="search"
              value={query}
            />
          </label>
          <label className="grid gap-2">
            <span className="flex items-center gap-2 font-bold">
              <SlidersHorizontal aria-hidden="true" size={18} />
              Category
            </span>
            <select
              className="sketch-input on-paper"
              onChange={(event) => setCategory(event.target.value)}
              value={category}
            >
              <option>All</option>
              {activityCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6 rounded-[22px] border border-chalk-green/30 bg-chalk-green/10 p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <CalendarDays aria-hidden="true" className="mt-1 shrink-0 text-chalk-dark" size={28} />
            <div>
              <h2 className="hand-title text-3xl font-black">Daily and yearly profile</h2>
              <p className="mt-1 text-chalk-dark/80">
                Estimate a whole lifestyle from travel, food, purchases, home energy, and flights.
              </p>
            </div>
          </div>
          <Link className="sketch-button subtle shrink-0" href="/daily-yearly">
            Open profile
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {filteredActivities.map((activity) => (
          <article
            className="contribution-card p-5"
            key={activity.slug}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-bold text-chalk-dark/70">{activity.category}</p>
                <h2 className="hand-title mt-1 text-3xl font-black">{activity.name}</h2>
                <p className="mt-2 text-chalk-dark/80">{activity.description}</p>
              </div>
              <span className="doodle-chip shrink-0 border-chalk-dark/60 text-chalk-dark">
                {activity.calculatorReady ? "Ready" : "Planned"}
              </span>
            </div>
            <dl className="mt-5 grid gap-2 text-sm">
              <div>
                <dt className="font-bold">Inputs</dt>
                <dd>{activity.inputUnit}</dd>
              </div>
              <div>
                <dt className="font-bold">Typical range</dt>
                <dd>{activity.typicalRange}</dd>
              </div>
            </dl>
            <div className="mt-5">
              {activity.calculatorReady ? (
                <Link className="sketch-button subtle" href={`/calculator/${activity.slug}`}>
                  Open calculator
                </Link>
              ) : (
                <span className="text-sm font-bold text-chalk-dark/70">Calculator architecture is ready for this module.</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

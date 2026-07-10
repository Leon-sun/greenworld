"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Download, PenLine, Plus, Trash2 } from "lucide-react";
import { Cell, Pie, PieChart as RechartsPieChart, ResponsiveContainer, Tooltip } from "recharts";
import {
  clearSavedActivities,
  deleteSavedActivity,
  duplicateSavedActivity,
  exportSavedActivitiesToCsv,
  loadSavedActivities
} from "@/lib/storage/footprintStorage";
import { formatKg, roundForDisplay } from "@/lib/format/formatEmission";
import type { ActivityCategory, SavedActivity } from "@/types/emissions";

const categoryColors: Record<ActivityCategory, string> = {
  Transportation: "#f2c96d",
  Flights: "#8fc5c9",
  "Home energy": "#91bc82",
  Food: "#db8d7d",
  Purchases: "#dfd7c5"
};

function buildEditHref(activity: SavedActivity): string {
  if (activity.activitySlug !== "gasoline-car") {
    return `/calculator/${activity.activitySlug}`;
  }

  const params = new URLSearchParams({
    distance: String(activity.inputs.distance ?? ""),
    unit: String(activity.inputs.distanceUnit ?? "km"),
    efficiency: String(activity.inputs.efficiency ?? ""),
    efficiencyUnit: String(activity.inputs.efficiencyUnit ?? "l_per_100km"),
    fuel: String(activity.inputs.fuelFactorId ?? "fuel-gasoline-placeholder"),
    passengers: String(activity.inputs.passengers ?? "1")
  });

  return `/calculator/gasoline-car?${params.toString()}`;
}

export function FootprintDashboard() {
  const [activities, setActivities] = useState<SavedActivity[]>([]);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    setActivities(loadSavedActivities());
    const refresh = () => setActivities(loadSavedActivities());
    window.addEventListener("greenworld-footprint-updated", refresh);
    return () => window.removeEventListener("greenworld-footprint-updated", refresh);
  }, []);

  const total = useMemo(
    () => activities.reduce((sum, activity) => sum + activity.totalKgCo2e, 0),
    [activities]
  );

  const chartData = useMemo(() => {
    const totals = new Map<ActivityCategory, number>();
    for (const activity of activities) {
      totals.set(activity.category, (totals.get(activity.category) ?? 0) + activity.totalKgCo2e);
    }

    return [...totals.entries()].map(([name, value]) => ({ name, value }));
  }, [activities]);

  function refresh(nextActivities: SavedActivity[]) {
    setActivities(nextActivities);
  }

  function clearAll() {
    clearSavedActivities();
    setActivities([]);
    setShareMessage("Cleared the local summary.");
  }

  function exportCsv() {
    const csv = exportSavedActivitiesToCsv(activities);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "greenworld-footprint.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function createShareLink() {
    const encoded = btoa(encodeURIComponent(JSON.stringify(activities)));
    const url = `${window.location.origin}/footprint?summary=${encoded}`;

    if (url.length > 1800) {
      setShareMessage("This summary is too large for a practical URL. Cloud-saved summaries belong in a future account feature.");
      return;
    }

    void navigator.clipboard?.writeText(url);
    setShareMessage("Copied a compact summary link.");
  }

  return (
    <section className="scribble-panel scribble-paper p-5 sm:p-7" aria-labelledby="footprint-heading">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="doodle-chip border-chalk-dark/60 text-chalk-dark">Local summary</p>
          <h1 id="footprint-heading" className="hand-title mt-4 text-4xl font-black sm:text-5xl">
            Carbon footprint
          </h1>
          <p className="mt-3 max-w-2xl text-chalk-dark/80">
            Saved calculations stay in this browser. Results remain estimates and may use placeholder factors.
          </p>
        </div>
        <div className="rounded-[24px_18px_26px_20px] border-2 border-chalk-dark/70 p-5 text-right">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-chalk-dark/70">Total</p>
          <p className="hand-title text-5xl font-black">{formatKg(total)}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="min-h-[260px] rounded-[22px_17px_25px_19px] border-2 border-chalk-dark/70 p-4">
          {chartData.length > 0 ? (
            <ResponsiveContainer height={250} width="100%">
              <RechartsPieChart>
                <Pie data={chartData} dataKey="value" innerRadius={58} outerRadius={92} nameKey="name">
                  {chartData.map((item) => (
                    <Cell fill={categoryColors[item.name]} key={item.name} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => {
                    const numericValue = typeof value === "number" ? value : Number(value ?? 0);
                    return `${roundForDisplay(numericValue)} kg CO₂e`;
                  }}
                />
              </RechartsPieChart>
            </ResponsiveContainer>
          ) : (
            <div className="grid h-full min-h-[230px] place-items-center text-center text-chalk-dark/70">
              <p>No saved activities yet.</p>
            </div>
          )}
        </div>

        <div className="grid gap-4">
          <div className="flex flex-wrap gap-3">
            <Link className="sketch-button subtle" href="/calculator/gasoline-car">
              <Plus aria-hidden="true" size={18} />
              Add activity
            </Link>
            <button className="sketch-button subtle" disabled={activities.length === 0} onClick={exportCsv} type="button">
              <Download aria-hidden="true" size={18} />
              Export CSV
            </button>
            <button className="sketch-button subtle" disabled={activities.length === 0} onClick={createShareLink} type="button">
              Share link
            </button>
            <button className="sketch-button subtle" disabled={activities.length === 0} onClick={clearAll} type="button">
              Clear all
            </button>
          </div>

          {shareMessage ? <p className="font-bold text-chalk-dark" role="status">{shareMessage}</p> : null}

          {activities.length > 0 ? (
            <div className="grid gap-3">
              {activities.map((activity) => (
                <article
                  className="grid gap-4 rounded-[20px_15px_22px_17px] border-2 border-chalk-dark/65 bg-white/20 p-4 md:grid-cols-[1fr_auto]"
                  key={activity.id}
                >
                  <div>
                    <p className="text-sm font-bold text-chalk-dark/70">{activity.category}</p>
                    <h2 className="hand-title text-3xl font-black">{activity.activityName}</h2>
                    <p className="mt-1 text-chalk-dark/80">{formatKg(activity.totalKgCo2e)}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 md:justify-end">
                    <Link className="sketch-button subtle" href={buildEditHref(activity)}>
                      <PenLine aria-hidden="true" size={17} />
                      Edit
                    </Link>
                    <button
                      className="sketch-button subtle"
                      onClick={() => refresh(duplicateSavedActivity(activity.id))}
                      type="button"
                    >
                      Duplicate
                    </button>
                    <button
                      aria-label={`Delete ${activity.activityName}`}
                      className="sketch-button subtle"
                      onClick={() => refresh(deleteSavedActivity(activity.id))}
                      type="button"
                    >
                      <Trash2 aria-hidden="true" size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-[22px_17px_25px_19px] border-2 border-chalk-dark/70 p-5">
              <p className="text-chalk-dark/80">Add a calculator result to start a local summary.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import { z } from "zod";
import type { SavedActivity } from "@/types/emissions";

export const FOOTPRINT_STORAGE_KEY = "greenworld-footprint-v1";

const savedActivitySchema = z.object({
  id: z.string().min(1),
  activitySlug: z.string().min(1),
  activityName: z.string().min(1),
  category: z.enum(["Transportation", "Flights", "Home energy", "Food", "Purchases"]),
  inputs: z.record(z.union([z.string(), z.number(), z.boolean()])),
  totalKgCo2e: z.number().finite().nonnegative(),
  createdAt: z.string().min(1),
  factorId: z.string().min(1)
});

const savedActivitiesSchema = z.array(savedActivitySchema);

export function parseSavedActivities(raw: string | null): SavedActivity[] {
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    const result = savedActivitiesSchema.safeParse(parsed);
    return result.success ? result.data : [];
  } catch {
    return [];
  }
}

export function loadSavedActivities(): SavedActivity[] {
  if (typeof window === "undefined") {
    return [];
  }

  return parseSavedActivities(window.localStorage.getItem(FOOTPRINT_STORAGE_KEY));
}

export function saveActivities(activities: SavedActivity[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(FOOTPRINT_STORAGE_KEY, JSON.stringify(activities));
}

export function addSavedActivity(activity: SavedActivity): SavedActivity[] {
  const nextActivities = [activity, ...loadSavedActivities()];
  saveActivities(nextActivities);
  return nextActivities;
}

export function deleteSavedActivity(activityId: string): SavedActivity[] {
  const nextActivities = loadSavedActivities().filter((activity) => activity.id !== activityId);
  saveActivities(nextActivities);
  return nextActivities;
}

export function clearSavedActivities(): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(FOOTPRINT_STORAGE_KEY);
}

export function duplicateSavedActivity(activityId: string): SavedActivity[] {
  const activities = loadSavedActivities();
  const activity = activities.find((item) => item.id === activityId);

  if (!activity) {
    return activities;
  }

  const duplicate: SavedActivity = {
    ...activity,
    id: createSavedActivityId(),
    createdAt: new Date().toISOString()
  };
  const nextActivities = [duplicate, ...activities];
  saveActivities(nextActivities);
  return nextActivities;
}

export function createSavedActivityId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `saved-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function csvEscape(value: string | number | boolean): string {
  const text = String(value);
  if (/[",\n]/.test(text)) {
    return `"${text.replaceAll("\"", "\"\"")}"`;
  }

  return text;
}

export function exportSavedActivitiesToCsv(activities: SavedActivity[]): string {
  const header = [
    "Activity",
    "Category",
    "Emissions kg CO2e",
    "Created at",
    "Factor ID",
    "Inputs"
  ];

  const rows = activities.map((activity) => [
    activity.activityName,
    activity.category,
    activity.totalKgCo2e,
    activity.createdAt,
    activity.factorId,
    JSON.stringify(activity.inputs)
  ]);

  return [header, ...rows].map((row) => row.map(csvEscape).join(",")).join("\n");
}

import { describe, expect, it } from "vitest";
import { exportSavedActivitiesToCsv, parseSavedActivities } from "@/lib/storage/footprintStorage";

describe("footprint storage parsing", () => {
  it("returns an empty list for missing or corrupted data", () => {
    expect(parseSavedActivities(null)).toEqual([]);
    expect(parseSavedActivities("not-json")).toEqual([]);
    expect(parseSavedActivities(JSON.stringify([{ id: "" }]))).toEqual([]);
  });

  it("parses valid saved activities", () => {
    const raw = JSON.stringify([
      {
        id: "one",
        activitySlug: "gasoline-car",
        activityName: "Gasoline car",
        category: "Transportation",
        inputs: { distance: 20, distanceUnit: "km" },
        totalKgCo2e: 3.9,
        createdAt: "2026-07-10T00:00:00.000Z",
        factorId: "fuel-gasoline-placeholder"
      }
    ]);

    expect(parseSavedActivities(raw)).toHaveLength(1);
  });

  it("exports CSV with escaped input JSON", () => {
    const csv = exportSavedActivitiesToCsv([
      {
        id: "one",
        activitySlug: "gasoline-car",
        activityName: "Gasoline car",
        category: "Transportation",
        inputs: { note: "quoted, value" },
        totalKgCo2e: 3.9,
        createdAt: "2026-07-10T00:00:00.000Z",
        factorId: "fuel-gasoline-placeholder"
      }
    ]);

    expect(csv).toContain("Activity,Category,Emissions kg CO2e");
    expect(csv).toContain("\"{\"\"note\"\":\"\"quoted, value\"\"}\"");
  });
});

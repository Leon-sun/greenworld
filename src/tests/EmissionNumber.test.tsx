import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmissionNumber } from "@/components/EmissionNumber";

describe("EmissionNumber", () => {
  it("renders a formatted CO2e value", () => {
    render(<EmissionNumber kgCo2e={42.56} />);

    expect(screen.getByText("42.6")).toBeInTheDocument();
    expect(screen.getByText("kg CO₂e")).toBeInTheDocument();
  });
});

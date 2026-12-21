import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeading } from "@/components/SectionHeading";

describe("SectionHeading", () => {
  it("shows the code-style text but reads the plain label to screen readers", () => {
    render(<SectionHeading id="speakers-heading" code="FEATURED_SPEAKERS" label="Featured speakers" />);

    const heading = screen.getByRole("heading", { level: 2, name: "Featured speakers" });
    expect(heading).toHaveTextContent("// FEATURED_SPEAKERS");
    expect(heading).toHaveAttribute("id", "speakers-heading");
  });

  it("can render as an h1", () => {
    render(<SectionHeading code="MY_SCHEDULE" label="My schedule" as="h1" />);
    expect(screen.getByRole("heading", { level: 1, name: "My schedule" })).toBeInTheDocument();
  });

  it("renders the aside only when one is given", () => {
    const { rerender } = render(<SectionHeading code="TRACKS" label="Tracks" />);
    expect(screen.queryByText("Showing 8 of 12")).not.toBeInTheDocument();

    rerender(<SectionHeading code="TRACKS" label="Tracks" aside="Showing 8 of 12" />);
    expect(screen.getByText("Showing 8 of 12")).toBeInTheDocument();
  });
});

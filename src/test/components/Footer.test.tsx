import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "@/components/Footer";

describe("Footer", () => {
  it("lists the page links under Navigate", () => {
    render(<Footer />);
    const nav = screen.getByRole("navigation", { name: "Navigate" });

    expect(within(nav).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/",
      "/#schedule",
      "/#speakers",
      "/my-schedule",
    ]);
  });

  it("links every track to the tracks section", () => {
    render(<Footer />);

    for (const name of ["Frontend", "Performance", "Accessibility", "Tooling"]) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", "/#tracks");
    }
  });

  it("shows the venue, city and dates", () => {
    render(<Footer />);
    const address = screen.getByText(/Pier 70/).closest("address");

    expect(address).toHaveTextContent("Pier 70");
    expect(address).toHaveTextContent("San Francisco, CA");
    expect(address).toHaveTextContent("Nov 15–17, 2026");
  });

  it("has a back-to-top link and the copyright line", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: "Back to top ↑" })).toHaveAttribute("href", "#top");
    expect(screen.getByText("© 2026 DevHorizon. All rights reserved.")).toBeInTheDocument();
  });

  it("hides the // prefix from screen readers", () => {
    render(<Footer />);
    expect(screen.getByRole("heading", { name: "Venue" })).toBeInTheDocument();
  });
});

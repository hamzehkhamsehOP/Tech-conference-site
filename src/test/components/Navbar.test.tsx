import { act, render, screen, within } from "@testing-library/react";
import type { NextRouter } from "next/router";
import { useRouter } from "next/router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { savedScheduleService } from "@/services/savedScheduleService";
import { Navbar } from "@/components/Navbar";

vi.mock("next/router", () => ({ useRouter: vi.fn() }));

function setPath(pathname: string) {
  vi.mocked(useRouter).mockReturnValue({ pathname } as NextRouter);
}

function mySchedule() {
  return screen.getByRole("link", { name: /^My Schedule/ });
}

// Browsers read the badge as "My Schedule 1 saved session". jsdom has no
// layout, so it doesn't see the badge as a separate flex item and drops the
// spaces around it; the pattern accepts both.
function badgeName(count: number, noun: string) {
  return new RegExp(`^My Schedule\\s*${count}\\s*saved ${noun}$`);
}

describe("Navbar", () => {
  beforeEach(() => setPath("/"));

  it("links the logo and every page", () => {
    render(<Navbar />);
    const nav = screen.getByRole("navigation", { name: "Main" });

    expect(within(nav).getByRole("link", { name: "DEVHORIZON_26" })).toHaveAttribute("href", "/");
    expect(within(nav).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(within(nav).getByRole("link", { name: "Schedule" })).toHaveAttribute("href", "/#schedule");
    expect(within(nav).getByRole("link", { name: "Speakers" })).toHaveAttribute("href", "/#speakers");
    expect(mySchedule()).toHaveAttribute("href", "/my-schedule");
  });

  it("marks the link for the current page", () => {
    setPath("/my-schedule");
    render(<Navbar />);

    expect(mySchedule()).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
  });

  it("marks Home on the home page", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    expect(mySchedule()).not.toHaveAttribute("aria-current");
  });

  it("shows no badge while nothing is saved", () => {
    render(<Navbar />);
    expect(mySchedule()).toHaveAccessibleName("My Schedule");
  });

  it("shows the saved count and updates it as sessions are saved and removed", () => {
    render(<Navbar />);

    act(() => savedScheduleService.save("s-01"));
    expect(mySchedule()).toHaveAccessibleName(badgeName(1, "session"));

    act(() => savedScheduleService.save("s-02"));
    expect(mySchedule()).toHaveAccessibleName(badgeName(2, "sessions"));

    act(() => savedScheduleService.clear());
    expect(mySchedule()).toHaveAccessibleName("My Schedule");
  });

  it("picks up sessions saved in another tab", () => {
    render(<Navbar />);

    act(() => {
      window.localStorage.setItem("techconf:saved-sessions", JSON.stringify(["s-04", "s-06"]));
      window.dispatchEvent(new StorageEvent("storage", { key: "techconf:saved-sessions" }));
    });
    expect(mySchedule()).toHaveAccessibleName(badgeName(2, "sessions"));
  });
});

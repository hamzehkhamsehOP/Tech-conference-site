import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { days, makeSession, makeSpeaker } from "@/test/fixtures";
import { Hero } from "@/components/home/Hero";

const featured = makeSession({
  title: "The next frontier of testing",
  dayId: "day-2",
  startTime: "09:00",
  room: "Room A",
  speaker: makeSpeaker({ name: "Jordan Reyes", role: "Principal Engineer", company: "Testbench" }),
});

describe("Hero", () => {
  it("shows the conference headline as the page's h1", () => {
    render(<Hero featured={featured} days={days} onViewTalk={() => {}} />);

    // The blinking "_" cursor is decorative and left out of the name.
    expect(screen.getByRole("heading", { level: 1, name: "where code meets the machine" })).toBeInTheDocument();
    expect(screen.getByText("Nov 15-17, 2026")).toBeInTheDocument();
    expect(screen.getByText("Pier 70, SF")).toBeInTheDocument();
  });

  it("introduces the featured keynote and its speaker", () => {
    render(<Hero featured={featured} days={days} onViewTalk={() => {}} />);

    expect(screen.getByText("Jordan Reyes")).toBeInTheDocument();
    expect(screen.getByText(/Principal Engineer/)).toHaveTextContent("Principal Engineer@Testbench");
    expect(screen.getByText("The next frontier of testing")).toBeInTheDocument();
    expect(screen.getByText("Nov 16 / 9:00 / Room A")).toBeInTheDocument();
  });

  it("opens the keynote when 'View talk' is clicked", async () => {
    const onViewTalk = vi.fn();
    render(<Hero featured={featured} days={days} onViewTalk={onViewTalk} />);

    const button = screen.getByRole("button", { name: "View talk" });
    expect(button).toHaveAttribute("aria-haspopup", "dialog");
    await userEvent.click(button);
    expect(onViewTalk).toHaveBeenCalledTimes(1);
  });

  it("shows the keynote portrait as a decorative image", () => {
    const { container } = render(<Hero featured={featured} days={days} onViewTalk={() => {}} />);
    const img = container.querySelector("img");

    expect(img).toHaveAttribute("alt", "");
    expect(img?.getAttribute("src")).toContain(encodeURIComponent("/speakers/elena-vasquez-keynote.jpg"));
  });
});

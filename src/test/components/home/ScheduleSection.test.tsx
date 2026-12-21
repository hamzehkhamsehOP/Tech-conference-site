import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { filterSessionsByTrack } from "@/services/scheduleService";
import { days, sessionById, sessions } from "@/test/fixtures";
import { ScheduleSection } from "@/components/home/ScheduleSection";

function ticketTitles(level: 3 | 4) {
  return screen
    .getAllByRole("heading", { level })
    .map((heading) => heading.textContent)
    .filter((text) => !text?.startsWith("Day_"));
}

describe("ScheduleSection", () => {
  it("starts with the four highlighted sessions", () => {
    render(<ScheduleSection sessions={sessions} days={days} trackName={null} onOpenSession={() => {}} />);

    expect(screen.getByRole("heading", { level: 2, name: "Schedule highlights" })).toBeInTheDocument();
    expect(screen.getByText("4 of 19 sessions")).toBeInTheDocument();
    // The sessions marked `highlight: true` in the data, in schedule order.
    expect(ticketTitles(3)).toEqual(["s-04", "s-06", "s-11", "s-17"].map((id) => sessionById(id).title));
    expect(screen.getAllByRole("button", { name: /^Show details:/ })).toHaveLength(4);
  });

  it("expands to the full schedule grouped by day, and collapses again", async () => {
    const user = userEvent.setup();
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    render(<ScheduleSection sessions={sessions} days={days} trackName={null} onOpenSession={() => {}} />);

    const viewAll = screen.getByRole("button", { name: /view full schedule/i });
    expect(viewAll).toHaveTextContent("+15");
    await user.click(viewAll);

    expect(screen.getByRole("heading", { level: 2, name: "Full schedule" })).toBeInTheDocument();
    expect(screen.getByText("19 of 19 sessions")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Day_1 — Nov 15" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Day_2 — Nov 16" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Day_3 — Nov 17" })).toBeInTheDocument();
    expect(ticketTitles(4)).toHaveLength(19);

    await user.click(screen.getByRole("button", { name: "Show highlights only" }));
    expect(screen.getByText("4 of 19 sessions")).toBeInTheDocument();
    expect(scrollIntoView).toHaveBeenCalled();
    scrollIntoView.mockRestore();
  });

  it("picks highlights from the filtered track and names the track", () => {
    const performance = filterSessionsByTrack(sessions, "performance");
    render(
      <ScheduleSection sessions={performance} days={days} trackName="Performance" onOpenSession={() => {}} />,
    );

    expect(screen.getByText(`4 of ${performance.length} sessions · Performance`)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /view full schedule/i })).toHaveTextContent(
      `+${performance.length - 4}`,
    );
  });

  it("shows everything, with no expand button, when there are four sessions or fewer", () => {
    render(
      <ScheduleSection sessions={sessions.slice(0, 3)} days={days} trackName={null} onOpenSession={() => {}} />,
    );

    expect(screen.getByRole("heading", { level: 2, name: "Full schedule" })).toBeInTheDocument();
    expect(ticketTitles(4)).toHaveLength(3);
    expect(screen.queryByRole("button", { name: /view full schedule|show highlights/i })).not.toBeInTheDocument();
  });

  it("says so when a track has no sessions", () => {
    render(<ScheduleSection sessions={[]} days={days} trackName="Tooling" onOpenSession={() => {}} />);

    expect(screen.getByText("No sessions in this track yet.")).toBeInTheDocument();
    expect(screen.getByText("0 of 0 sessions · Tooling")).toBeInTheDocument();
  });

  it("opens a session from its ticket", async () => {
    const onOpenSession = vi.fn();
    render(<ScheduleSection sessions={sessions} days={days} trackName={null} onOpenSession={onOpenSession} />);

    await userEvent.click(
      screen.getByRole("button", { name: "Show details: Video compression for the web: the middle-out approach" }),
    );
    expect(onOpenSession).toHaveBeenCalledWith(expect.objectContaining({ id: "s-04" }));
  });
});

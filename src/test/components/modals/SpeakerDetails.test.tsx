import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { days, makeSession, makeSpeaker } from "@/test/fixtures";
import { SpeakerDetails } from "@/components/modals/SpeakerDetails";

const speaker = makeSpeaker({ track: "tooling", expertise: ["Monorepos", "CI"] });
const talk = makeSession({ id: "t-01", title: "Testing the untestable", speaker });
const workshop = makeSession({
  id: "t-02",
  title: "Hands-on test harnesses",
  format: "Workshop",
  dayId: "day-2",
  startTime: "13:00",
  endTime: "14:30",
  room: "Room B",
  speaker,
});

function renderDetails(sessions = [talk, workshop], onSelectSession = vi.fn()) {
  render(
    <SpeakerDetails
      titleId="modal-title"
      speaker={speaker}
      sessions={sessions}
      days={days}
      onSelectSession={onSelectSession}
    />,
  );
  return onSelectSession;
}

describe("SpeakerDetails", () => {
  it("uses the speaker's name as the title the dialog points to", () => {
    renderDetails();
    expect(screen.getByRole("heading", { level: 2, name: "Jordan Reyes" })).toHaveAttribute("id", "modal-title");
  });

  it("shows the role, location, track, bio and expertise", () => {
    renderDetails();

    expect(screen.getByText("Staff Engineer @Testbench")).toBeInTheDocument();
    expect(screen.getByText("Lisbon, PT")).toBeInTheDocument();
    expect(screen.getByText("Tooling")).toBeInTheDocument();
    expect(screen.getByText("Jordan builds design systems and writes about testing UI.")).toBeInTheDocument();
    expect(screen.getByText("Monorepos")).toBeInTheDocument();
    expect(screen.getByText("CI")).toBeInTheDocument();
  });

  it("lists every session with its day, time and room", () => {
    renderDetails();
    const section = screen.getByRole("heading", { name: "Sessions (2)" }).closest("section")!;

    expect(within(section).getByRole("button", { name: /^Testing the untestable/ })).toHaveTextContent(
      "Day 1 / Nov 15 / 9:00–9:45 / Room A",
    );
    expect(within(section).getByRole("button", { name: /^Hands-on test harnesses/ })).toHaveTextContent(
      "Day 2 / Nov 16 / 13:00–14:30 / Room B",
    );
  });

  it("uses the singular heading for one session", () => {
    renderDetails([talk]);
    expect(screen.getByRole("heading", { name: "Session" })).toBeInTheDocument();
  });

  it("opens a session when its title is clicked", async () => {
    const onSelectSession = renderDetails();
    await userEvent.click(screen.getByRole("button", { name: /^Hands-on test harnesses/ }));
    expect(onSelectSession).toHaveBeenCalledWith(workshop);
  });

  it("lets each session be saved without opening it", async () => {
    const onSelectSession = renderDetails();

    await userEvent.click(screen.getByRole("button", { name: "Save “Hands-on test harnesses” to My Schedule" }));
    expect(
      screen.getByRole("button", { name: "Remove “Hands-on test harnesses” from My Schedule" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(onSelectSession).not.toHaveBeenCalled();
  });
});

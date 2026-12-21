import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { days, makeSession, makeSpeaker } from "@/test/fixtures";
import { SessionDetails } from "@/components/modals/SessionDetails";

const speaker = makeSpeaker();
const session = makeSession({
  track: "accessibility",
  format: "Workshop",
  level: "Advanced",
  dayId: "day-3",
  startTime: "10:00",
  endTime: "11:30",
  room: "Room C",
  tags: ["Testing", "ARIA"],
  speaker,
});

function renderDetails(onSelectSpeaker = vi.fn()) {
  render(<SessionDetails titleId="modal-title" session={session} days={days} onSelectSpeaker={onSelectSpeaker} />);
  return onSelectSpeaker;
}

describe("SessionDetails", () => {
  it("uses the session title as the title the dialog points to", () => {
    renderDetails();
    expect(screen.getByRole("heading", { level: 2, name: "Testing the untestable" })).toHaveAttribute(
      "id",
      "modal-title",
    );
  });

  it("shows the track, format, level, day, time and room", () => {
    renderDetails();

    expect(screen.getByText("// Accessibility")).toBeInTheDocument();
    expect(screen.getByText("Workshop")).toBeInTheDocument();
    expect(screen.getByText("Advanced")).toBeInTheDocument();
    expect(screen.getByText("Day 3 / Nov 17 / 10:00–11:30 / Room C")).toBeInTheDocument();
  });

  it("shows the abstract and tags", () => {
    renderDetails();

    expect(screen.getByRole("heading", { level: 3, name: "Abstract" })).toBeInTheDocument();
    expect(screen.getByText(session.abstract)).toBeInTheDocument();
    expect(screen.getByText("#Testing")).toBeInTheDocument();
    expect(screen.getByText("#ARIA")).toBeInTheDocument();
  });

  it("introduces the speaker and links to their profile", async () => {
    const onSelectSpeaker = renderDetails();

    expect(screen.getByText("Jordan Reyes")).toBeInTheDocument();
    expect(screen.getByText("Staff Engineer @Testbench")).toBeInTheDocument();
    expect(screen.getByText(speaker.bio)).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "View speaker profile" }));
    expect(onSelectSpeaker).toHaveBeenCalledWith(speaker);
  });

  it("adds the session to My Schedule from the primary button", async () => {
    renderDetails();

    const save = screen.getByRole("button", { name: "Save “Testing the untestable” to My Schedule" });
    expect(save).toHaveTextContent("Add to my schedule");
    await userEvent.click(save);
    expect(screen.getByRole("button", { name: /^Remove/ })).toHaveTextContent("In my schedule");
  });
});

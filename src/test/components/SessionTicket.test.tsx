import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { days, makeSession } from "@/test/fixtures";
import { SessionTicket } from "@/components/SessionTicket";

const session = makeSession({ startTime: "09:00", endTime: "09:45" });

describe("SessionTicket", () => {
  it("shows the title as an h3, the speaker, the times and the day", () => {
    render(<SessionTicket session={session} day={days[0]} onOpen={() => {}} />);

    expect(screen.getByRole("heading", { level: 3, name: "Testing the untestable" })).toBeInTheDocument();
    expect(screen.getByText("Jordan Reyes")).toBeInTheDocument();
    expect(screen.getByText("// Testbench")).toBeInTheDocument();
    expect(screen.getByText("9:00")).toBeInTheDocument();
    expect(screen.getByText("9:45")).toBeInTheDocument();
    expect(screen.getByText("Day 1")).toBeInTheDocument();
    expect(screen.getAllByText("Frontend").length).toBeGreaterThan(0);
  });

  it("uses the heading level it is given", () => {
    render(<SessionTicket session={session} onOpen={() => {}} headingLevel="h4" />);
    expect(screen.getByRole("heading", { level: 4, name: "Testing the untestable" })).toBeInTheDocument();
  });

  it("falls back to the day id when no day is passed", () => {
    render(<SessionTicket session={session} onOpen={() => {}} />);
    expect(screen.getByText("day-1")).toBeInTheDocument();
  });

  it("opens the details when 'Show details' is clicked", async () => {
    const onOpen = vi.fn();
    render(<SessionTicket session={session} onOpen={onOpen} />);

    const details = screen.getByRole("button", { name: "Show details: Testing the untestable" });
    expect(details).toHaveAttribute("aria-haspopup", "dialog");
    await userEvent.click(details);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it("shows a Save button by default, and saving does not open the details", async () => {
    const onOpen = vi.fn();
    render(<SessionTicket session={session} onOpen={onOpen} />);

    await userEvent.click(screen.getByRole("button", { name: "Save “Testing the untestable” to My Schedule" }));
    expect(screen.getByRole("button", { name: /^Remove “Testing the untestable”/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(onOpen).not.toHaveBeenCalled();
  });

  it("replaces the Save button with a custom action", () => {
    render(<SessionTicket session={session} onOpen={() => {}} action={<button type="button">Remove</button>} />);

    expect(screen.getByRole("button", { name: "Remove" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Save/ })).not.toBeInTheDocument();
  });

  it("renders a notice under the actions", () => {
    render(<SessionTicket session={session} onOpen={() => {}} notice={<p>Overlaps with “Other talk”</p>} />);
    expect(screen.getByText("Overlaps with “Other talk”")).toBeInTheDocument();
  });

  it("labels workshops and keynotes but not regular talks", () => {
    const { rerender } = render(<SessionTicket session={session} onOpen={() => {}} />);
    expect(screen.queryByText("Talk")).not.toBeInTheDocument();

    rerender(<SessionTicket session={makeSession({ format: "Workshop" })} onOpen={() => {}} />);
    expect(screen.getByText("Workshop")).toBeInTheDocument();
  });
});

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { tracks } from "@/test/fixtures";
import { TracksSection } from "@/components/home/TracksSection";

function trackButtons() {
  return within(screen.getByRole("group", { name: "Filter by track" })).getAllByRole("button");
}

describe("TracksSection", () => {
  it("shows one toggle button per track, none pressed when showing all", () => {
    render(<TracksSection tracks={tracks} value="all" onChange={() => {}} />);

    expect(screen.getByRole("heading", { name: "Tracks" })).toBeInTheDocument();
    expect(trackButtons()).toHaveLength(4);
    trackButtons().forEach((button) => expect(button).toHaveAttribute("aria-pressed", "false"));
    expect(screen.getByText("Select a track to filter speakers & schedule")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Clear ×" })).not.toBeInTheDocument();
  });

  it("selects a track when its card is clicked", async () => {
    const onChange = vi.fn();
    render(<TracksSection tracks={tracks} value="all" onChange={onChange} />);

    await userEvent.click(screen.getByRole("button", { name: /^performance/i }));
    expect(onChange).toHaveBeenCalledWith("performance");
  });

  it("marks the selected track and says what it is filtering by", () => {
    render(<TracksSection tracks={tracks} value="performance" onChange={() => {}} />);

    expect(screen.getByRole("button", { name: /^performance/i })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /^frontend/i })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText(/Filtering by/)).toHaveTextContent("Filtering by Performance");
  });

  it("goes back to all tracks when the selected card is clicked again", async () => {
    const onChange = vi.fn();
    render(<TracksSection tracks={tracks} value="performance" onChange={onChange} />);

    await userEvent.click(screen.getByRole("button", { name: /^performance/i }));
    expect(onChange).toHaveBeenCalledWith("all");
  });

  it("switches straight to another track while one is selected", async () => {
    const onChange = vi.fn();
    render(<TracksSection tracks={tracks} value="performance" onChange={onChange} />);

    await userEvent.click(screen.getByRole("button", { name: /^tooling/i }));
    expect(onChange).toHaveBeenCalledWith("tooling");
  });

  it("clears the filter with the Clear button", async () => {
    const onChange = vi.fn();
    render(<TracksSection tracks={tracks} value="accessibility" onChange={onChange} />);

    await userEvent.click(screen.getByRole("button", { name: "Clear ×" }));
    expect(onChange).toHaveBeenCalledWith("all");
  });

  it("shows each track's description", () => {
    render(<TracksSection tracks={tracks} value="all" onChange={() => {}} />);
    expect(screen.getByRole("button", { name: /^tooling/i })).toHaveTextContent("Level up your developer workflow");
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { makeSession, makeSpeaker } from "@/test/fixtures";
import { SpeakerCard, SpeakerCardSkeleton } from "@/components/SpeakerCard";

describe("SpeakerCard", () => {
  const speaker = makeSpeaker();

  it("is one button showing the name, role, company and talk", () => {
    render(<SpeakerCard speaker={speaker} talk={makeSession()} onOpen={() => {}} />);

    const card = screen.getByRole("button");
    expect(card).toHaveAttribute("aria-haspopup", "dialog");
    expect(card).toHaveTextContent("Jordan Reyes");
    expect(card).toHaveTextContent("Staff Engineer @Testbench");
    expect(card).toHaveTextContent("Testing the untestable");
  });

  it("leaves out the talk line when the speaker has no session", () => {
    render(<SpeakerCard speaker={speaker} onOpen={() => {}} />);
    expect(screen.queryByText("Testing the untestable")).not.toBeInTheDocument();
  });

  it("calls onOpen when clicked", async () => {
    const onOpen = vi.fn();
    render(<SpeakerCard speaker={speaker} onOpen={onOpen} />);

    await userEvent.click(screen.getByRole("button", { name: /jordan reyes/i }));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });

  it("can be opened from the keyboard", async () => {
    const onOpen = vi.fn();
    render(<SpeakerCard speaker={speaker} onOpen={onOpen} />);

    await userEvent.tab();
    expect(screen.getByRole("button")).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});

describe("SpeakerCardSkeleton", () => {
  it("renders placeholder blocks with no text or buttons", () => {
    const { container } = render(<SpeakerCardSkeleton />);
    expect(container.textContent).toBe("");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(container.querySelectorAll(".animate-pulse").length).toBeGreaterThan(0);
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { days, sessionById, sessions, speakerById } from "@/test/fixtures";
import { ConferenceModal, type ModalState } from "@/components/modals/ConferenceModal";

/** Holds the modal state the way HomeView and MyScheduleView do. */
function Harness({ initial }: { initial: ModalState }) {
  const [state, setState] = useState<ModalState>(initial);
  return <ConferenceModal state={state} onChange={setState} sessions={sessions} days={days} />;
}

const elena = speakerById("elena-vasquez");
const keynote = sessionById("s-01");

function dialog() {
  return document.querySelector("dialog")!;
}

describe("ConferenceModal", () => {
  it("is closed when the state is null", () => {
    render(<Harness initial={null} />);
    expect(dialog().open).toBe(false);
  });

  it("shows a speaker with only that speaker's sessions", () => {
    render(<Harness initial={{ kind: "speaker", speaker: elena }} />);

    expect(screen.getByRole("dialog", { name: "Elena Vasquez" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Sessions (2)" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^The next frontier of web development/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: new RegExp(`^${sessionById("s-13").title}`) })).toBeInTheDocument();
  });

  it("shows a session", () => {
    render(<Harness initial={{ kind: "session", session: keynote }} />);
    expect(screen.getByRole("dialog", { name: keynote.title })).toBeInTheDocument();
  });

  it("switches from a speaker to one of their sessions and back", async () => {
    const user = userEvent.setup();
    render(<Harness initial={{ kind: "speaker", speaker: elena }} />);

    await user.click(screen.getByRole("button", { name: /^The next frontier of web development/ }));
    expect(screen.getByRole("dialog", { name: keynote.title })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();

    await user.click(screen.getByRole("button", { name: "View speaker profile" }));
    expect(screen.getByRole("dialog", { name: "Elena Vasquez" })).toBeInTheDocument();
  });

  it("reports each change through onChange", async () => {
    const onChange = vi.fn();
    render(
      <ConferenceModal
        state={{ kind: "session", session: keynote }}
        onChange={onChange}
        sessions={sessions}
        days={days}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "View speaker profile" }));
    expect(onChange).toHaveBeenLastCalledWith({ kind: "speaker", speaker: keynote.speaker });

    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it("closes from the close button and from Escape", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Harness initial={{ kind: "speaker", speaker: elena }} />);

    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(dialog().open).toBe(false);
    unmount();

    render(<Harness initial={{ kind: "session", session: keynote }} />);
    await user.keyboard("{Escape}");
    expect(dialog().open).toBe(false);
  });
});

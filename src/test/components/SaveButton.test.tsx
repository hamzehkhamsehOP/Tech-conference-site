import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { savedScheduleService } from "@/services/savedScheduleService";
import { SaveButton } from "@/components/SaveButton";

const saveName = "Save “Testing the untestable” to My Schedule";
const removeName = "Remove “Testing the untestable” from My Schedule";

function storedIds() {
  return JSON.parse(window.localStorage.getItem("techconf:saved-sessions") ?? "[]");
}

describe("SaveButton", () => {
  it("starts unsaved", () => {
    render(<SaveButton sessionId="t-01" sessionTitle="Testing the untestable" />);

    const button = screen.getByRole("button", { name: saveName });
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(button).toHaveTextContent("Save");
  });

  it("saves the session on click and removes it on the next click", async () => {
    const user = userEvent.setup();
    render(<SaveButton sessionId="t-01" sessionTitle="Testing the untestable" />);

    await user.click(screen.getByRole("button", { name: saveName }));
    const button = screen.getByRole("button", { name: removeName });
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(button).toHaveTextContent("Saved");
    expect(storedIds()).toEqual(["t-01"]);

    await user.click(button);
    expect(screen.getByRole("button", { name: saveName })).toHaveAttribute("aria-pressed", "false");
    expect(storedIds()).toEqual([]);
  });

  it("shows as saved when the session was saved earlier", () => {
    savedScheduleService.save("t-01");
    render(<SaveButton sessionId="t-01" sessionTitle="Testing the untestable" />);
    expect(screen.getByRole("button", { name: removeName })).toHaveAttribute("aria-pressed", "true");
  });

  it("uses the longer wording for the primary tone", async () => {
    render(<SaveButton sessionId="t-01" sessionTitle="Testing the untestable" tone="primary" />);

    expect(screen.getByRole("button")).toHaveTextContent("Add to my schedule");
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toHaveTextContent("In my schedule");
  });

  it("does not let the click reach the parent element", async () => {
    const parentClick = vi.fn();
    render(
      <div onClick={parentClick}>
        <SaveButton sessionId="t-01" sessionTitle="Testing the untestable" />
      </div>,
    );

    await userEvent.click(screen.getByRole("button"));
    expect(parentClick).not.toHaveBeenCalled();
  });

  it("keeps every button for the same session in sync", async () => {
    render(
      <>
        <SaveButton sessionId="t-01" sessionTitle="Testing the untestable" />
        <SaveButton sessionId="t-01" sessionTitle="Testing the untestable" tone="primary" />
      </>,
    );

    await userEvent.click(screen.getAllByRole("button")[0]);
    screen.getAllByRole("button").forEach((button) => {
      expect(button).toHaveAttribute("aria-pressed", "true");
    });
  });
});

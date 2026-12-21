import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Modal } from "@/components/modals/Modal";

function renderModal({ open = true, contentKey = "a" } = {}) {
  const onClose = vi.fn();
  const ui = (isOpen: boolean, key: string) => (
    <Modal open={isOpen} onClose={onClose} labelledBy="modal-title" contentKey={key}>
      <h2 id="modal-title">Speaker details</h2>
      <button type="button">Inside button</button>
    </Modal>
  );
  const result = render(ui(open, contentKey));
  return {
    onClose,
    dialog: result.container.querySelector("dialog")!,
    rerender: (isOpen: boolean, key = contentKey) => result.rerender(ui(isOpen, key)),
  };
}

describe("Modal", () => {
  it("stays closed while open is false", () => {
    const { dialog } = renderModal({ open: false });
    expect(dialog.open).toBe(false);
  });

  it("opens as a dialog named by its title and focuses the close button", () => {
    const { dialog } = renderModal();

    expect(dialog.open).toBe(true);
    expect(screen.getByRole("dialog", { name: "Speaker details" })).toBe(dialog);
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
  });

  it("calls onClose from the close button", async () => {
    const { onClose } = renderModal();
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when Escape closes the dialog", async () => {
    const { onClose, dialog } = renderModal();
    await userEvent.keyboard("{Escape}");

    expect(dialog.open).toBe(false);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose for a click on the backdrop but not inside the content", async () => {
    const { onClose, dialog } = renderModal();

    await userEvent.click(screen.getByRole("button", { name: "Inside button" }));
    await userEvent.click(screen.getByRole("heading", { name: "Speaker details" }));
    expect(onClose).not.toHaveBeenCalled();

    // A click on the ::backdrop lands on the <dialog> element itself.
    fireEvent.click(dialog);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("closes the dialog when open becomes false", () => {
    const { dialog, rerender } = renderModal();
    rerender(false);
    expect(dialog.open).toBe(false);
  });

  it("scrolls back to the top and refocuses Close when the content changes", async () => {
    const scrollTo = vi.spyOn(Element.prototype, "scrollTo");
    const { rerender } = renderModal({ contentKey: "speaker-1" });

    await userEvent.click(screen.getByRole("button", { name: "Inside button" }));
    expect(screen.getByRole("button", { name: "Inside button" })).toHaveFocus();
    scrollTo.mockClear();

    rerender(true, "session-1");
    expect(scrollTo).toHaveBeenCalledWith({ top: 0 });
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
    scrollTo.mockRestore();
  });
});

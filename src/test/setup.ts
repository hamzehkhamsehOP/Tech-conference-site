import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import { savedScheduleService } from "@/services/savedScheduleService";

// The services wait 350ms in the browser to feel like a network call.
// Tests don't need the wait, so the services resolve straight away.
vi.mock("@/services/apiClient", () => ({
  simulateLatency: () => Promise.resolve(),
}));

// jsdom has <dialog> and its `open` attribute but not showModal()/close(),
// and it doesn't scroll. These stand-ins behave like the browser closely
// enough for the components: close() fires "close", Escape closes the top
// modal dialog, and the scroll calls do nothing.
const openModals: HTMLDialogElement[] = [];

HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
  if (this.open) return;
  this.open = true;
  openModals.push(this);
};

HTMLDialogElement.prototype.show = function show(this: HTMLDialogElement) {
  this.open = true;
};

HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
  if (!this.open) return;
  this.open = false;
  openModals.splice(openModals.indexOf(this), 1);
  this.dispatchEvent(new Event("close"));
};

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const top = openModals.findLast((dialog) => dialog.isConnected && dialog.open);
  if (top && top.dispatchEvent(new Event("cancel", { cancelable: true }))) top.close();
});

Element.prototype.scrollIntoView = function scrollIntoView() {};
Element.prototype.scrollTo = function scrollTo() {};

afterEach(() => {
  cleanup();
  openModals.length = 0;
  // Saved sessions live in a module-level store backed by localStorage.
  // Empty both so every test starts with nothing saved.
  savedScheduleService.clear();
  window.localStorage.clear();
});

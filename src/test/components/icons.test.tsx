import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  AlertIcon,
  ArrowRightIcon,
  BookmarkIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  MapPinIcon,
  PlusIcon,
  Spinner,
  TrashIcon,
} from "@/components/icons";

const icons = {
  AlertIcon,
  ArrowRightIcon,
  BookmarkIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  MapPinIcon,
  PlusIcon,
  TrashIcon,
};

describe("icons", () => {
  it.each(Object.entries(icons))("%s is a hidden 16px svg by default", (_, Icon) => {
    const svg = render(<Icon />).container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("width", "16");
    expect(svg).toHaveAttribute("height", "16");
  });

  it("lets props override the defaults", () => {
    const svg = render(<CloseIcon width={18} height={18} className="shrink-0" />).container.querySelector("svg");
    expect(svg).toHaveAttribute("width", "18");
    expect(svg).toHaveClass("shrink-0");
  });

  it("fills the bookmark only when asked", () => {
    const outline = render(<BookmarkIcon />).container.querySelector("svg");
    const filled = render(<BookmarkIcon filled />).container.querySelector("svg");
    expect(outline).toHaveAttribute("fill", "none");
    expect(filled).toHaveAttribute("fill", "currentColor");
  });

  it("renders the spinner as a hidden, spinning element", () => {
    const spinner = render(<Spinner className="text-lime" />).container.firstElementChild;
    expect(spinner).toHaveAttribute("aria-hidden", "true");
    expect(spinner).toHaveClass("animate-spin", "text-lime");
  });
});

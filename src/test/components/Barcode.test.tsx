import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Barcode } from "@/components/Barcode";

function bars(container: HTMLElement) {
  return [...container.querySelectorAll("rect")].map((rect) => ({
    x: Number(rect.getAttribute("x")),
    width: Number(rect.getAttribute("width")),
  }));
}

describe("Barcode", () => {
  it("is decorative, so screen readers skip it", () => {
    const { container } = render(<Barcode seed="s-01" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("draws the same bars every time for the same seed", () => {
    const first = render(<Barcode seed="s-01" />).container.innerHTML;
    const second = render(<Barcode seed="s-01" />).container.innerHTML;
    expect(first).toBe(second);
  });

  it("draws different bars for different seeds", () => {
    const a = bars(render(<Barcode seed="s-01" />).container);
    const b = bars(render(<Barcode seed="s-02" />).container);
    expect(a).not.toEqual(b);
  });

  it("keeps every bar inside the 100-wide viewBox with a gap after each one", () => {
    const list = bars(render(<Barcode seed="s-17" />).container);
    expect(list.length).toBeGreaterThan(10);
    list.forEach((bar, index) => {
      expect(bar.x + bar.width).toBeLessThanOrEqual(100);
      if (index > 0) {
        const previous = list[index - 1];
        expect(bar.x).toBeGreaterThan(previous.x + previous.width);
      }
    });
  });

  it("passes the className through to the svg", () => {
    const { container } = render(<Barcode seed="s-01" className="h-9 w-full" />);
    expect(container.querySelector("svg")).toHaveClass("h-9", "w-full");
  });
});

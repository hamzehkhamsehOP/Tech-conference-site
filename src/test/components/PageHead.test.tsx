import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { PageHead } from "@/components/PageHead";

// next/head needs the Next.js runtime to move tags into <head>. In tests it
// just renders its children; React 19 then hoists <title> and <meta> into
// document.head by itself.
vi.mock("next/head", () => ({
  default: ({ children }: { children: ReactNode }) => children,
}));

function description() {
  return document.head.querySelector('meta[name="description"]')?.getAttribute("content");
}

describe("PageHead", () => {
  it("uses the conference name and description by default", () => {
    render(<PageHead />);
    expect(document.title).toBe("DevHorizon 2026");
    expect(description()).toBe(
      "A three-day conference for engineers who build the interfaces humans use every day.",
    );
  });

  it("puts the page title in front of the conference name", () => {
    render(<PageHead title="My Schedule" description="The sessions you saved for the conference." />);
    expect(document.title).toBe("My Schedule · DevHorizon 2026");
    expect(description()).toBe("The sessions you saved for the conference.");
  });
});

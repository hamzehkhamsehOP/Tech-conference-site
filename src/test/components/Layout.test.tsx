import { render, screen } from "@testing-library/react";
import type { NextRouter } from "next/router";
import { useRouter } from "next/router";
import { describe, expect, it, vi } from "vitest";
import { Layout } from "@/components/Layout";

vi.mock("next/router", () => ({ useRouter: vi.fn() }));

describe("Layout", () => {
  it("wraps the page in the navbar, a main landmark and the footer", () => {
    vi.mocked(useRouter).mockReturnValue({ pathname: "/" } as NextRouter);
    render(
      <Layout>
        <h1>Page content</h1>
      </Layout>,
    );

    const [header, main, footer] = [
      screen.getByRole("banner"),
      screen.getByRole("main"),
      screen.getByRole("contentinfo"),
    ];
    expect(main).toContainElement(screen.getByRole("heading", { name: "Page content" }));
    expect(header.compareDocumentPosition(main) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(main.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

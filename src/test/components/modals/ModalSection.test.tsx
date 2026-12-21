import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ModalSection } from "@/components/modals/ModalSection";

describe("ModalSection", () => {
  it("renders an h3 that shows the code but reads the label, then its children", () => {
    render(
      <ModalSection code="Abstract" label="Abstract text">
        <p>What the talk covers.</p>
      </ModalSection>,
    );

    const heading = screen.getByRole("heading", { level: 3, name: "Abstract text" });
    expect(heading).toHaveTextContent("// Abstract");
    expect(screen.getByText("What the talk covers.")).toBeInTheDocument();
  });
});

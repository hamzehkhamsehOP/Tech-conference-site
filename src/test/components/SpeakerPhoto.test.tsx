import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { makeSpeaker } from "@/test/fixtures";
import { SpeakerPhoto } from "@/components/SpeakerPhoto";

describe("SpeakerPhoto", () => {
  it("shows the photo as a decorative image when the speaker has one", () => {
    const { container } = render(
      <SpeakerPhoto speaker={makeSpeaker({ photo: "/speakers/jordan-reyes.jpg" })} sizes="25vw" />,
    );

    const img = container.querySelector("img");
    expect(img).toHaveAttribute("alt", "");
    expect(img).toHaveAttribute("sizes", "25vw");
    expect(img?.getAttribute("src")).toContain(encodeURIComponent("/speakers/jordan-reyes.jpg"));
    expect(screen.queryByText("JR")).not.toBeInTheDocument();
  });

  it("falls back to the speaker's initials when there is no photo", () => {
    const { container } = render(
      <SpeakerPhoto speaker={makeSpeaker({ name: "Jordan Reyes", photo: undefined })} sizes="25vw" />,
    );

    expect(container.querySelector("img")).not.toBeInTheDocument();
    expect(screen.getByText("JR")).toBeInTheDocument();
  });

  it("treats hyphens as word breaks and keeps at most two letters", () => {
    render(<SpeakerPhoto speaker={makeSpeaker({ name: "mei-lin zhang", photo: undefined })} sizes="25vw" />);
    expect(screen.getByText("ML")).toBeInTheDocument();
  });

  it("paints the background in the speaker's track colour", () => {
    const { container } = render(
      <SpeakerPhoto speaker={makeSpeaker({ track: "tooling" })} sizes="25vw" className="size-28" />,
    );
    expect(container.firstElementChild).toHaveClass("bg-t-tooling", "size-28");
  });

  it("uses the initials size it is given", () => {
    render(
      <SpeakerPhoto
        speaker={makeSpeaker({ photo: undefined })}
        sizes="112px"
        initialsClassName="text-3xl"
      />,
    );
    expect(screen.getByText("JR")).toHaveClass("text-3xl");
  });
});

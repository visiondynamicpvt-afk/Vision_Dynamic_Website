import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { TechMarquee } from "@/components/site/Sections";
import { services } from "@/lib/site-data";

const NAMES = services.map((service) => service.name);

describe("Services marquee", () => {
  afterEach(cleanup);

  it("repeats all studio services four times so the loop never blanks", () => {
    const { container } = render(<TechMarquee />);
    const groups = Array.from(container.querySelectorAll(".tech-marquee-group"));
    const [first, ...rest] = groups;
    if (!first) throw new Error("marquee group missing");

    expect(groups).toHaveLength(4);
    groups.forEach((group) => {
      const pills = Array.from(group.querySelectorAll(".tech-pill")).map((pill) =>
        pill.textContent?.trim(),
      );
      expect(pills).toEqual(NAMES);
    });

    expect(first.getAttribute("aria-hidden")).not.toBe("true");
    expect(rest.every((group) => group.getAttribute("aria-hidden") === "true")).toBe(true);
  });
});

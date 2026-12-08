import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { choreograph, validateLogoLayers } from "@/lib/brand-animation";
import { BrandPreloader } from "@/components/site/BrandPreloader";

const VALID_STROKED_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" width="400" height="260">
  <g id="bp-ring"><circle cx="200" cy="100" r="70" stroke="#0B2D5C" stroke-width="2" /></g>
  <g id="bp-vertical"><path d="M180 60 H220 V140 H180 Z" fill="#0B2D5C" /></g>
  <g id="bp-horizontal"><rect x="120" y="180" width="160" height="4" fill="#F47B20" /></g>
  <g id="bp-details">
    <circle id="far-dot" cx="340" cy="100" r="4" fill="#F47B20" />
    <circle id="near-dot" cx="215" cy="100" r="4" fill="#0B2D5C" />
  </g>
  <g id="bp-text">
    <text x="140" y="220">V</text>
    <text x="160" y="220">D</text>
  </g>
</svg>`;

const VALID_FILLED_RING_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260">
  <g id="bp-ring"><path d="M200 30 A70 70 0 1 0 200 170 Z" fill="#0B2D5C" /></g>
  <g id="bp-vertical"><rect x="190" y="60" width="20" height="80" fill="#0B2D5C" /></g>
  <g id="bp-horizontal"><rect x="140" y="180" width="120" height="4" fill="#F47B20" /></g>
  <g id="bp-details"><circle cx="200" cy="40" r="4" fill="#F47B20" /></g>
  <g id="bp-text"><text x="200" y="220">VD</text></g>
</svg>`;

function parseSvg(markup: string): SVGSVGElement {
  const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
  const svg = doc.querySelector("svg");
  if (!svg) throw new Error("Missing SVG in test markup");
  return document.importNode(svg, true) as SVGSVGElement;
}

describe("brand-animation choreograph", () => {
  it("animates stroked ring, vertical/horizontal clips, outward-sorted details, and staggered text", () => {
    const svg = parseSvg(VALID_STROKED_SVG);
    expect(validateLogoLayers(svg).valid).toBe(true);
    expect(choreograph(svg, 1600)).toBe(true);

    const ringCircle = svg.querySelector<SVGElement>("#bp-ring circle")!;
    expect(ringCircle.style.animationName).toBe("bp-draw");
    expect(ringCircle.style.strokeDasharray).not.toBe("");

    const vertical = svg.querySelector<SVGElement>("#bp-vertical")!;
    expect(vertical.style.animationName).toBe("bp-grow-up");

    const horizontal = svg.querySelector<SVGElement>("#bp-horizontal")!;
    expect(horizontal.style.animationName).toBe("bp-spread");

    const wrappers = Array.from(svg.querySelectorAll<SVGElement>("#bp-details > g.bp-wrap"));
    expect(wrappers).toHaveLength(2);
    const nearWrap = svg.querySelector("#near-dot")!.parentElement as unknown as SVGElement;
    const farWrap = svg.querySelector("#far-dot")!.parentElement as unknown as SVGElement;
    expect(nearWrap.style.animationName).toBe("bp-leaf");
    expect(farWrap.style.animationName).toBe("bp-leaf");
    expect(Number.parseInt(nearWrap.style.animationDelay, 10)).toBeLessThan(
      Number.parseInt(farWrap.style.animationDelay, 10),
    );

    const letters = Array.from(svg.querySelectorAll<SVGElement>("#bp-text > text"));
    expect(letters).toHaveLength(2);
    const [firstLetter, secondLetter] = letters;
    expect(firstLetter!.style.animationName).toBe("bp-fade");
    expect(secondLetter!.style.animationName).toBe("bp-fade");
    expect(Number.parseInt(firstLetter!.style.animationDelay, 10)).toBeLessThan(
      Number.parseInt(secondLetter!.style.animationDelay, 10),
    );
  });

  it("injects a rotated -90deg circular SVG mask when #bp-ring is a filled shape", () => {
    const svg = parseSvg(VALID_FILLED_RING_SVG);
    expect(choreograph(svg, 1600)).toBe(true);

    const ring = svg.querySelector<SVGElement>("#bp-ring")!;
    const maskAttr = ring.getAttribute("mask");
    expect(maskAttr).toMatch(/^url\(#bp-ring-mask-\d+\)$/);

    const maskCircle = svg.querySelector<SVGElement>("defs mask circle")!;
    expect(maskCircle.getAttribute("stroke")).toBe("#ffffff");
    expect(maskCircle.getAttribute("transform")).toContain("rotate(-90");
    expect(maskCircle.style.animationName).toBe("bp-draw");
  });
});

describe("BrandPreloader lifecycle and fail-safes", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    document.documentElement.classList.remove("brand-preloading");
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.documentElement.classList.remove("brand-preloading");
  });

  it("injects SVG, arms choreography, transitions active -> leaving -> done, and unlocks scroll", async () => {
    const onComplete = vi.fn();
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      text: async () => VALID_STROKED_SVG,
    } as Response);

    const { container } = render(
      <BrandPreloader duration={1000} hold={200} exit={300} onComplete={onComplete} />,
    );

    expect(document.documentElement.classList.contains("brand-preloading")).toBe(true);

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.classList.contains("bp-armed")).toBe(true);
    expect(svg?.hasAttribute("width")).toBe(false);
    expect(svg?.hasAttribute("height")).toBe(false);

    act(() => vi.advanceTimersByTime(1200));
    expect(container.querySelector(".brand-preloader")?.classList.contains("is-leaving")).toBe(
      true,
    );
    expect(document.documentElement.classList.contains("brand-preloading")).toBe(false);

    act(() => vi.advanceTimersByTime(300));
    expect(container.querySelector(".brand-preloader")).toBeNull();
    expect(onComplete).toHaveBeenCalledOnce();
  });

  it("hides immediately when prefers-reduced-motion is enabled", () => {
    const onComplete = vi.fn();
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);

    const { container } = render(<BrandPreloader onComplete={onComplete} />);
    expect(container.querySelector(".brand-preloader")).toBeNull();
    expect(document.documentElement.classList.contains("brand-preloading")).toBe(false);
    expect(onComplete).toHaveBeenCalledOnce();
  });

  it("warns and dismisses immediately if required layer IDs are missing", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const onComplete = vi.fn();
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      text: async () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"></svg>`,
    } as Response);

    const { container } = render(<BrandPreloader onComplete={onComplete} />);
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(warn).toHaveBeenCalledWith(expect.stringContaining("missing required layer IDs"));
    expect(container.querySelector(".brand-preloader")).toBeNull();
    expect(document.documentElement.classList.contains("brand-preloading")).toBe(false);
    expect(onComplete).toHaveBeenCalledOnce();
  });

  it("warns and dismisses immediately if fetch times out after 2500ms", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const onComplete = vi.fn();
    vi.spyOn(globalThis, "fetch").mockReturnValue(new Promise(() => {}));

    const { container } = render(<BrandPreloader onComplete={onComplete} />);
    act(() => vi.advanceTimersByTime(2500));

    expect(warn).toHaveBeenCalledWith(expect.stringContaining("Timed out"));
    expect(container.querySelector(".brand-preloader")).toBeNull();
    expect(document.documentElement.classList.contains("brand-preloading")).toBe(false);
    expect(onComplete).toHaveBeenCalledOnce();
  });
});

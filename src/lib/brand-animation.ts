const SVG_NS = "http://www.w3.org/2000/svg";
const EASING = "cubic-bezier(.22, 1, .36, 1)";

export const DEFAULT_PRELOADER_DURATION = 1600;

export const REQUIRED_LAYER_IDS = [
  "bp-ring",
  "bp-vertical",
  "bp-horizontal",
  "bp-details",
  "bp-text",
] as const;

export type LayerId = (typeof REQUIRED_LAYER_IDS)[number];

/** Normalized [start, length] windows expressed as fractions of total `duration`. */
export const TIMELINE = {
  ring: [0.0, 0.44] as const,
  vertical: [0.14, 0.34] as const,
  horizontal: [0.26, 0.32] as const,
  details: [0.34, 0.38] as const,
  text: [0.54, 0.46] as const,
} as const;

type TimeWindow = readonly [start: number, length: number];

export type LayerValidationResult = {
  valid: boolean;
  missing: LayerId[];
};

export function validateLogoLayers(svg: SVGSVGElement): LayerValidationResult {
  const missing: LayerId[] = [];
  for (const id of REQUIRED_LAYER_IDS) {
    if (!svg.querySelector(`#${id}`)) {
      missing.push(id);
    }
  }
  return { valid: missing.length === 0, missing };
}

function applyAnimation(el: SVGElement, keyframe: string, window: TimeWindow, duration: number) {
  const [start, length] = window;
  el.style.animationName = keyframe;
  el.style.animationDuration = `${Math.max(1, Math.round(length * duration))}ms`;
  el.style.animationDelay = `${Math.max(0, Math.round(start * duration))}ms`;
  el.style.animationTimingFunction = EASING;
  el.style.animationFillMode = "both";
}

function safeGetBBox(el: SVGElement): { x: number; y: number; width: number; height: number } {
  if ("getBBox" in el && typeof (el as SVGGraphicsElement).getBBox === "function") {
    try {
      const box = (el as SVGGraphicsElement).getBBox();
      if (Number.isFinite(box.x) && Number.isFinite(box.y)) {
        return { x: box.x, y: box.y, width: box.width, height: box.height };
      }
    } catch {
      // Fallback for detached/hidden SVGs or JSDOM
    }
  }

  const cx = Number.parseFloat(el.getAttribute("cx") ?? "");
  const cy = Number.parseFloat(el.getAttribute("cy") ?? "");
  if (Number.isFinite(cx) && Number.isFinite(cy)) {
    const r = Number.parseFloat(el.getAttribute("r") ?? "0") || 0;
    return { x: cx - r, y: cy - r, width: r * 2, height: r * 2 };
  }

  const x = Number.parseFloat(el.getAttribute("x") ?? "0") || 0;
  const y = Number.parseFloat(el.getAttribute("y") ?? "0") || 0;
  const width = Number.parseFloat(el.getAttribute("width") ?? "0") || 0;
  const height = Number.parseFloat(el.getAttribute("height") ?? "0") || 0;
  return { x, y, width, height };
}

function getSvgViewBox(svg: SVGSVGElement): {
  x: number;
  y: number;
  width: number;
  height: number;
} {
  const raw = svg.getAttribute("viewBox");
  if (raw) {
    const parts = raw
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (parts.length === 4 && parts.every(Number.isFinite)) {
      const [x = 0, y = 0, width = 400, height = 260] = parts;
      return { x, y, width, height };
    }
  }
  const box = safeGetBBox(svg);
  return {
    x: box.x,
    y: box.y,
    width: box.width || 400,
    height: box.height || 260,
  };
}

function measureStrokeLength(el: SVGElement): number {
  if ("getTotalLength" in el && typeof (el as SVGGeometryElement).getTotalLength === "function") {
    try {
      const len = (el as SVGGeometryElement).getTotalLength();
      if (Number.isFinite(len) && len > 0) return len;
    } catch {
      // Fallback below
    }
  }
  if (el.tagName.toLowerCase() === "circle") {
    const r = Number.parseFloat(el.getAttribute("r") ?? "0");
    if (Number.isFinite(r) && r > 0) return 2 * Math.PI * r;
  }
  const box = safeGetBBox(el);
  return Math.max(1, 2 * (box.width + box.height) || 600);
}

function isStrokedGeometry(el: SVGElement): boolean {
  const tag = el.tagName.toLowerCase();
  if (!["circle", "ellipse", "path", "rect", "polygon", "polyline", "line"].includes(tag)) {
    return false;
  }
  const attrStroke = el.getAttribute("stroke");
  if (attrStroke && attrStroke !== "none") return true;
  if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
    const computed = window.getComputedStyle(el).stroke;
    if (computed && computed !== "none") return true;
  }
  return false;
}

let maskSequence = 0;

function animateRing(svg: SVGSVGElement, ring: SVGElement, duration: number) {
  // Check if #bp-ring itself or its sole child is a stroked geometry element
  let strokedTarget: SVGElement | null = null;
  if (isStrokedGeometry(ring)) {
    strokedTarget = ring;
  } else if (ring.children.length === 1 && isStrokedGeometry(ring.children[0] as SVGElement)) {
    strokedTarget = ring.children[0] as SVGElement;
  }

  if (strokedTarget) {
    const length = Math.ceil(measureStrokeLength(strokedTarget));
    strokedTarget.style.setProperty("--bp-dash-length", `${length}`);
    strokedTarget.style.strokeDasharray = `${length}`;
    strokedTarget.style.strokeDashoffset = `${length}`;
    if (strokedTarget.tagName.toLowerCase() === "circle") {
      const cx = strokedTarget.getAttribute("cx") ?? "0";
      const cy = strokedTarget.getAttribute("cy") ?? "0";
      const existingTransform = strokedTarget.getAttribute("transform");
      if (!existingTransform) {
        strokedTarget.setAttribute("transform", `rotate(-90 ${cx} ${cy})`);
      }
    }
    applyAnimation(strokedTarget, "bp-draw", TIMELINE.ring, duration);
    return;
  }

  // Fallback for filled shapes, multi-element groups, or raster <image> rings:
  // Dynamically inject a circular SVG <mask> with a white stroke rotated -90deg
  // so it sweeps smoothly clockwise from 12 o'clock.
  const box = safeGetBBox(ring);
  const vb = getSvgViewBox(svg);
  const cx = box.width > 0 ? box.x + box.width / 2 : vb.x + vb.width / 2;
  const cy = box.height > 0 ? box.y + box.height / 2 : vb.y + vb.height / 2;
  const maxDim = Math.max(box.width, box.height) || Math.min(vb.width, vb.height);
  const r = maxDim / 2;
  const circumference = Math.ceil(2 * Math.PI * r);

  let defs = svg.querySelector("defs");
  if (!defs) {
    defs = document.createElementNS(SVG_NS, "defs");
    svg.insertBefore(defs, svg.firstChild);
  }

  const maskId = `bp-ring-mask-${++maskSequence}`;
  const mask = document.createElementNS(SVG_NS, "mask");
  mask.setAttribute("id", maskId);

  const maskCircle = document.createElementNS(SVG_NS, "circle");
  maskCircle.setAttribute("cx", `${cx}`);
  maskCircle.setAttribute("cy", `${cy}`);
  maskCircle.setAttribute("r", `${r}`);
  maskCircle.setAttribute("fill", "none");
  maskCircle.setAttribute("stroke", "#ffffff");
  maskCircle.setAttribute("stroke-width", `${Math.ceil(maxDim * 1.15)}`);
  maskCircle.setAttribute("transform", `rotate(-90 ${cx} ${cy})`);
  maskCircle.style.setProperty("--bp-dash-length", `${circumference}`);
  maskCircle.style.strokeDasharray = `${circumference}`;
  maskCircle.style.strokeDashoffset = `${circumference}`;

  applyAnimation(maskCircle, "bp-draw", TIMELINE.ring, duration);
  mask.appendChild(maskCircle);
  defs.appendChild(mask);
  ring.setAttribute("mask", `url(#${maskId})`);
}

function animateDetails(svg: SVGSVGElement, detailsGroup: SVGElement, duration: number) {
  const children = Array.from(detailsGroup.children).filter(
    (node): node is SVGElement => node instanceof SVGElement,
  );
  if (children.length === 0) return;

  // Determine the logo's anchor center from #bp-ring, #bp-vertical, or viewBox
  const anchorEl =
    svg.querySelector<SVGElement>("#bp-ring") ?? svg.querySelector<SVGElement>("#bp-vertical");
  const anchorBox = anchorEl ? safeGetBBox(anchorEl) : getSvgViewBox(svg);
  const vb = getSvgViewBox(svg);
  const anchorX = anchorBox.width > 0 ? anchorBox.x + anchorBox.width / 2 : vb.x + vb.width / 2;
  const anchorY = anchorBox.height > 0 ? anchorBox.y + anchorBox.height / 2 : vb.y + vb.height / 2;

  // Wrap each direct child in a fresh <g class="bp-wrap"> so scaling never overwrites
  // the child's own SVG transform/rotation, and compute Euclidean distance from anchor.
  const wrapped = children.map((child) => {
    const box = safeGetBBox(child);
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const distance = Math.hypot(cx - anchorX, cy - anchorY);

    const wrapper = document.createElementNS(SVG_NS, "g");
    wrapper.setAttribute("class", "bp-wrap");
    detailsGroup.insertBefore(wrapper, child);
    wrapper.appendChild(child);

    return { wrapper, distance };
  });

  // Sort nearest-first so details bloom organically outward
  wrapped.sort((a, b) => a.distance - b.distance);

  const [windowStart, windowLength] = TIMELINE.details;
  const itemFraction = Math.min(windowLength * 0.55, 0.22);
  const spread = Math.max(0, windowLength - itemFraction);
  const count = wrapped.length;

  wrapped.forEach(({ wrapper }, index) => {
    const progress = count > 1 ? index / (count - 1) : 0;
    const itemStart = windowStart + progress * spread;
    applyAnimation(wrapper, "bp-leaf", [itemStart, itemFraction], duration);
  });
}

function animateText(textGroup: SVGElement, duration: number) {
  const letters = Array.from(textGroup.children).filter(
    (node): node is SVGElement => node instanceof SVGElement,
  );

  const [windowStart, windowLength] = TIMELINE.text;

  if (letters.length <= 1) {
    applyAnimation(textGroup, "bp-fade", TIMELINE.text, duration);
    return;
  }

  const letterFraction = Math.min(windowLength * 0.48, 0.2);
  const spread = Math.max(0, windowLength - letterFraction);

  letters.forEach((letter, index) => {
    const progress = index / (letters.length - 1);
    const letterStart = windowStart + progress * spread;
    applyAnimation(letter, "bp-fade", [letterStart, letterFraction], duration);
  });
}

/**
 * Choreographs an injected inline SVG logo on a normalized fractional timeline.
 * Returns `true` if all required layers were found and animated, or `false` if
 * required layers are missing.
 */
export function choreograph(
  svg: SVGSVGElement,
  duration: number = DEFAULT_PRELOADER_DURATION,
): boolean {
  const { valid } = validateLogoLayers(svg);
  if (!valid) return false;

  const ring = svg.querySelector<SVGElement>("#bp-ring");
  const vertical = svg.querySelector<SVGElement>("#bp-vertical");
  const horizontal = svg.querySelector<SVGElement>("#bp-horizontal");
  const details = svg.querySelector<SVGElement>("#bp-details");
  const text = svg.querySelector<SVGElement>("#bp-text");

  if (ring) animateRing(svg, ring, duration);
  if (vertical) applyAnimation(vertical, "bp-grow-up", TIMELINE.vertical, duration);
  if (horizontal) applyAnimation(horizontal, "bp-spread", TIMELINE.horizontal, duration);
  if (details) animateDetails(svg, details, duration);
  if (text) animateText(text, duration);

  return true;
}

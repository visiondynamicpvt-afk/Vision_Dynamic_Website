import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Intro } from "@/components/site/Intro";

describe("Intro sequence", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
    document.body.classList.remove("locked", "revealed");
  });

  it("waits for the logo reveal before starting the original film", () => {
    const { container } = render(<Intro />);
    const film = container.querySelector("video");
    const logo = screen.getByRole("img", { name: "Vision Dynamic logo" });
    if (!film) throw new Error("Intro film missing");
    Object.defineProperty(film, "readyState", { value: 2 });
    fireEvent.load(logo);
    fireEvent.loadedData(film);
    act(() => vi.advanceTimersByTime(4199));
    expect(film.play).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(film.play).toHaveBeenCalledOnce();
    expect(film.playbackRate).toBe(2);
  });

  it("shows no skip control and restores scrolling when the reveal ends", () => {
    render(<Intro />);
    expect(document.body.classList.contains("locked")).toBe(true);
    expect(screen.queryByRole("button", { name: /Skip/ })).toBeNull();
    act(() => vi.advanceTimersByTime(14000));
    expect(document.body.classList.contains("locked")).toBe(false);
    expect(screen.queryByRole("button", { name: /Skip/ })).toBeNull();
  });

  it("bypasses both animations when reduced motion is requested", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const { container } = render(<Intro />);
    expect(container.querySelector("video")).toBeNull();
    expect(document.body.classList.contains("locked")).toBe(false);
  });
});

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { categories } from "../data/content.js";

const SPEED = 45; // pixels per second, moving right to left. Lower = slower.
const PAUSE_AFTER_USER_MS = 2500; // auto-scroll waits this long after you scroll, drag or tap an arrow
const ARROW_STEP = 320; // pixels moved by one arrow click

// An endless strip of cloth categories.
//  - It scrolls by itself, right to left.
//  - You can also scroll it yourself: swipe on a phone, drag with the mouse, use a trackpad, or tap the arrows.
//  - It pauses while the mouse is over it, and starts again a moment after you stop.
// The list is rendered three times and the scroll position is kept in the middle copy, so it never runs out
// in either direction.
export default function CategoryMarquee() {
  const scrollerRef = useRef(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;

    const reduceMotion =
      typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let lastTime = 0;
    let pos = 0; // exact (fractional) scroll position kept by the auto-scroll
    let lastSet = 0; // the position the auto-scroll last wrote, used to spot manual scrolling
    let holdUntil = 0; // auto-scroll is paused until this time
    let needSync = true; // re-read the real position before the next automatic step
    let hovering = false;
    let dragging = false;
    let dragStartX = 0;
    let dragStartLeft = 0;

    const third = () => el.scrollWidth / 3;

    // Start inside the middle copy.
    el.scrollLeft = third();
    lastSet = el.scrollLeft;

    const hold = (ms = PAUSE_AFTER_USER_MS) => {
      holdUntil = performance.now() + ms;
      needSync = true;
    };

    const step = (time) => {
      const dt = Math.min((time - (lastTime || time)) / 1000, 0.05);
      lastTime = time;

      if (!reduceMotion && !hovering && !dragging && time > holdUntil) {
        if (needSync) {
          pos = el.scrollLeft;
          needSync = false;
        }
        pos += SPEED * dt;
        const t = third();
        if (t > 0 && pos >= 2 * t) pos -= t;
        el.scrollLeft = pos;
        lastSet = el.scrollLeft;
      } else {
        needSync = true;
      }

      raf = requestAnimationFrame(step);
    };

    const onScroll = () => {
      const t = third();
      if (!t) return;

      // A position the auto-scroll did not write means the visitor moved it.
      if (Math.abs(el.scrollLeft - lastSet) > 2) hold();

      // Jump between copies without any visible change.
      if (el.scrollLeft >= 2 * t) {
        el.scrollLeft -= t;
        lastSet = el.scrollLeft;
      } else if (el.scrollLeft <= 0) {
        el.scrollLeft += t;
        lastSet = el.scrollLeft;
      }
    };

    const onPointerEnter = (e) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onPointerLeave = (e) => {
      if (e.pointerType === "mouse") {
        hovering = false;
        hold(800);
      }
    };
    const onPointerDown = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return; // touch already scrolls natively
      dragging = true;
      dragStartX = e.clientX;
      dragStartLeft = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onPointerMove = (e) => {
      if (!dragging) return;
      el.scrollLeft = dragStartLeft - (e.clientX - dragStartX);
    };
    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "";
      try {
        el.releasePointerCapture(e.pointerId);
      } catch (_) {
        // pointer was already released
      }
      hold();
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerenter", onPointerEnter);
    el.addEventListener("pointerleave", onPointerLeave);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("touchstart", () => hold(), { passive: true });

    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerenter", onPointerEnter);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endDrag);
      el.removeEventListener("pointercancel", endDrag);
    };
  }, []);

  const nudge = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * ARROW_STEP, behavior: "smooth" });
  };

  const copies = [0, 1, 2];

  return (
    <div className="relative border-y border-ink-100 bg-white py-5" aria-label="Fabrics and clothing we cover">
      <div
        ref={scrollerRef}
        className="hide-scrollbar flex cursor-grab select-none overflow-x-auto overscroll-x-contain"
      >
        {copies.map((copy) =>
          categories.map((name) => (
            <span
              key={`${copy}-${name}`}
              aria-hidden={copy !== 1 ? "true" : undefined}
              className="mr-3 shrink-0 whitespace-nowrap rounded-full border border-ink-200 bg-ink-50 px-5 py-2 text-sm font-semibold text-ink-600"
            >
              {name}
            </span>
          ))
        )}
      </div>

      {/* Soft fade at both edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent sm:w-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent sm:w-20" />

      {/* Arrows for mouse users */}
      <button
        type="button"
        onClick={() => nudge(-1)}
        aria-label="Scroll categories left"
        className="absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 shadow-soft transition-colors hover:border-brand-300 hover:text-brand-600 md:flex"
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => nudge(1)}
        aria-label="Scroll categories right"
        className="absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-700 shadow-soft transition-colors hover:border-brand-300 hover:text-brand-600 md:flex"
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </div>
  );
}
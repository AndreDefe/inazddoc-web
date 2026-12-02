import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

const HIDE_DELAY_MS = 900;

export function OverlayScrollbar() {
  const [visible, setVisible] = useState(false);
  const [metrics, setMetrics] = useState({
    thumbH: 48,
    thumbTop: 0,
    trackH: 0,
  });
  const hideTimer = useRef<number | null>(null);
  const dragging = useRef(false);
  const dragOffset = useRef(0);

  const update = () => {
    const doc = document.documentElement;
    const scrollTop = window.scrollY;
    const viewH = window.innerHeight;
    const scrollH = Math.max(doc.scrollHeight, viewH);
    const trackH = viewH;
    const ratio = viewH / scrollH;
    const thumbH = Math.max(40, Math.round(trackH * ratio));
    const maxThumbTop = Math.max(0, trackH - thumbH);
    const maxScroll = Math.max(1, scrollH - viewH);
    const thumbTop = (scrollTop / maxScroll) * maxThumbTop;

    setMetrics({ thumbH, thumbTop, trackH });
  };

  const show = () => {
    setVisible(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      if (!dragging.current) setVisible(false);
    }, HIDE_DELAY_MS);
  };

  useEffect(() => {
    update();
    const onScroll = () => {
      update();
      show();
    };
    const onResize = () => update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      const viewH = window.innerHeight;
      const scrollH = Math.max(document.documentElement.scrollHeight, viewH);
      const thumbH = metrics.thumbH;
      const maxThumbTop = Math.max(0, viewH - thumbH);
      const maxScroll = Math.max(1, scrollH - viewH);
      const nextTop = Math.min(
        maxThumbTop,
        Math.max(0, e.clientY - dragOffset.current),
      );
      window.scrollTo({ top: (nextTop / maxThumbTop) * maxScroll });
      show();
    };

    const onUp = () => {
      if (!dragging.current) return;
      dragging.current = false;
      document.body.style.userSelect = "";
      show();
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [metrics.thumbH]);

  const onThumbDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    dragging.current = true;
    dragOffset.current = e.clientY - metrics.thumbTop;
    document.body.style.userSelect = "none";
    show();
  };

  // Don't render custom bar when content fits
  if (metrics.trackH > 0 && metrics.thumbH >= metrics.trackH - 2) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-y-0 right-0 z-[100] w-3"
      aria-hidden
    >
      <div
        className={clsx(
          "pointer-events-auto absolute right-1 w-1.5 rounded-full bg-white/35 shadow-[0_0_0_1px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-opacity duration-500 ease-out hover:bg-brand/70",
          visible ? "opacity-100" : "opacity-0",
        )}
        style={{
          height: metrics.thumbH,
          transform: `translateY(${metrics.thumbTop}px)`,
        }}
        onPointerDown={onThumbDown}
      />
    </div>
  );
}
